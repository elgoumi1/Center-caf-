import React from 'react';
import { getDictionary, getLocaleDir, resolveInitialLocale } from '../data/i18n';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected application error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      const saved =
        typeof window !== 'undefined' ? localStorage.getItem('hc_locale_v1') : null;
      const navLang = typeof navigator !== 'undefined' ? navigator.language : undefined;
      const activeLocale = resolveInitialLocale(saved, navLang);
      const dict = getDictionary(activeLocale);
      const dir = getLocaleDir(activeLocale);

      return (
        <div
          dir={dir}
          lang={activeLocale}
          className="min-h-screen bg-[#F8F7F4] flex items-center justify-center p-6"
        >
          <div className="max-w-lg w-full bg-white border border-[#E5E7EB] rounded-xl p-8 shadow-sm">
            <h1 className="text-2xl font-semibold text-[#18181B]">
              {dict.errorTitle}
            </h1>
            <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
              {dict.errorDesc}
            </p>
            <pre
              dir="ltr"
              className="mt-4 p-3 bg-[#F8F7F4] border border-[#E6E0D6] rounded-lg text-xs font-mono text-[#18181B] overflow-x-auto"
            >
              {this.state.message}
            </pre>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 px-5 py-2.5 bg-[#18181B] text-white text-sm font-medium rounded-lg hover:bg-[#27272A] transition-colors"
            >
              {dict.errorReload}
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
