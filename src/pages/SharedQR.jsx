import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Download, Eye, QrCode as QrCodeIcon } from 'lucide-react';
import { supabase } from '../supabaseClient';
import QRCode from 'qrcode';
import Seo from '../components/Seo';

function SharedQR() {
  const { qrId } = useParams();
  const [qrData, setQrData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQrDataAndTrackScan = async () => {
      if (!qrId) {
        setLoading(false);
        return;
      }

      try {
        // Fetch QR data by ID or Short ID
        const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(qrId);
        
        let query = supabase
          .from('qr_codes')
          .select('*, scans:qr_scans(count)');

        if (isUuid) {
          query = query.or(`id.eq.${qrId},short_id.eq.${qrId}`);
        } else {
          query = query.eq('short_id', qrId);
        }

        const { data, error } = await query.single();

        if (error || !data) throw error || new Error('QR code not found');
        
        // Track the scan asynchronously
        await supabase.from('qr_scans').insert({ qr_code_id: data.id });

        const formattedData = {
          id: data.id,
          type: data.content_type,
          content: data.content_data,
          qrImage: data.image_url,
          scans: (data.scans[0]?.count || 0) + 1, // Add 1 for the current scan
          createdAt: data.created_at,
          customization: data.customization_options,
        };

        setQrData(formattedData);
      } catch (err) {
        console.error('Error fetching QR data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchQrDataAndTrackScan();
  }, [qrId]);
  
  const handleDownload = async (format) => {
    if (!qrData) return;
    
    try {
      if (format === 'png') {
        const link = document.createElement('a');
        link.download = `qrcode-${qrData.id}.png`;
        link.href = qrData.qrImage;
        link.click();
      } else if (format === 'svg') {
        const svg = await QRCode.toString(qrData.content, {
          type: 'svg',
          color: {
            dark: qrData.customization.foreground,
            light: qrData.customization.background
          },
          errorCorrectionLevel: 'H'
        });

        const blob = new Blob([svg], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = `qrcode-${qrData.id}.svg`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error(`Error downloading ${format}:`, error);
      alert(`Failed to download ${format}.`);
    }
  };

  const seoElement = (
    <Seo
      title={qrData ? `${qrData.type} Shared QR Code` : 'Shared QR Code'}
      description="View and download a shared QR code."
      path={`/qr/${qrId}`}
      robots="noindex,nofollow"
    />
  );

  if (loading) {
    return (
      <div className="flex-1 bg-[#FAFAFA] dark:bg-[#09090B] flex items-center justify-center py-24">
        <Seo title="Loading..." robots="noindex,nofollow" />
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-[#A1A1AA] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">Loading QR details...</p>
        </div>
      </div>
    );
  }

  if (!qrData) {
    return (
      <div className="flex-1 bg-[#FAFAFA] dark:bg-[#09090B] flex items-center justify-center px-4 py-24">
        <Seo title="Not Found" robots="noindex,nofollow" />
        <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] max-w-md w-full text-center p-9 shadow-card">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-5 text-red-400">
            <QrCodeIcon size={24} />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#09090B] dark:text-[#FAFAFA] mb-2">QR Code Not Found</h1>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed mb-6">
            The QR code you are looking for might have been deleted or the link is incorrect.
          </p>
          <Link to="/" className="btn-primary inline-flex">Go to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-[#FAFAFA] dark:bg-[#09090B] py-16 px-4">
      {seoElement}
      <div className="max-w-md mx-auto animate-fadeInUp">
        <div className="bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] rounded-[20px] p-7 sm:p-8 shadow-card">
          <div className="text-center mb-6">
            <h1 className="font-display font-bold text-2xl text-[#09090B] dark:text-[#FAFAFA] tracking-tight">
              Shared QR Code
            </h1>
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">Scan or download this QR code</p>
          </div>

          <div className="bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-2xl p-6 flex justify-center mb-6">
            <div className="bg-white p-4 rounded-xl">
              <img
                src={qrData.qrImage}
                alt="QR Code"
                className="w-52 h-52 block"
              />
            </div>
          </div>

          <div className="space-y-2.5 mb-6">
            <div className="flex justify-between items-center px-4 py-3 bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl">
              <span className="text-xs text-[#52525B] dark:text-[#A1A1AA] font-medium">Type</span>
              <span className="badge badge-purple capitalize">{qrData.type}</span>
            </div>

            <div className="flex justify-between items-center px-4 py-3 bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl">
              <span className="text-xs text-[#52525B] dark:text-[#A1A1AA] font-medium">Total Scans</span>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                <Eye size={14} className="text-[#71717A]" />
                {qrData.scans}
              </div>
            </div>

            <div className="px-4 py-3 bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-white/[0.08] rounded-xl">
              <p className="text-xs text-[#71717A] mb-1">Content</p>
              <p className="text-xs text-[#09090B] dark:text-[#FAFAFA] font-mono break-all">{qrData.content}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => handleDownload('png')} className="btn-primary py-3 text-sm">
              <Download size={15} />
              PNG
            </button>
            <button onClick={() => handleDownload('svg')} className="btn-secondary py-3 text-sm">
              <Download size={15} />
              SVG
            </button>
          </div>

          <Link to="/" className="block text-center mt-6 text-xs text-[#71717A] hover:text-[#09090B] dark:hover:text-[#FAFAFA] transition-colors">
            Create your own at <span className="text-[#09090B] dark:text-[#FAFAFA] font-medium">qr-generator.digital</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SharedQR;
