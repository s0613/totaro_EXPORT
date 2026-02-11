// app/brand-gallery/page.tsx
import BrandChatSection from "@/components/brand/BrandChatSection";

export const metadata = {
  title: "Brand Gallery • TOTARO Conversation",
  description: "TOTARO가 만든 브랜드를 대화형으로 탐색하세요.",
};

export default function BrandGalleryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <h1 className="text-2xl font-bold tracking-tight">
            Brand Gallery
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            TOTARO가 함께 만든 브랜드를 대화형으로 탐색하세요.
          </p>
        </div>
      </header>

      {/* Chat Section */}
      <BrandChatSection />

      {/* Footer */}
      <footer className="border-t bg-white py-8 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} TOTARO. All rights reserved.</p>
      </footer>
    </main>
  );
}
