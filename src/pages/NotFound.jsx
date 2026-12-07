import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowLeft } from 'lucide-react';
import Seo from '../components/Seo';

function NotFound() {
  return (
    <>
      <Seo
        title="404 - Page Not Found"
        description="The page you were looking for could not be found."
        robots="noindex,nofollow"
      />
      <div className="flex-1 bg-[#FAFAFA] dark:bg-[#09090B] flex flex-col items-center justify-center text-center px-4 py-24">
        <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#111113] border border-[#E4E4E7] dark:border-white/[0.08] flex items-center justify-center text-amber-400 mb-6">
          <AlertTriangle size={26} />
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#09090B] dark:text-[#FAFAFA] mb-3">
          404 — Page Not Found
        </h1>
        <p className="text-base text-[#52525B] dark:text-[#A1A1AA] max-w-md mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary px-6 py-3">
          <ArrowLeft size={16} />
          Back to Homepage
        </Link>
      </div>
    </>
  );
}

export default NotFound;
