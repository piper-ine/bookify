import BookCard from "@/components/BookCard";
import HeroSection from "@/components/HeroSection";
import { sampleBooks } from "@/lib/constants";


const Page = () => {


  return (
    <main className="min-h-screen px-1 pb-18 pt-28 wrapper container">
      <HeroSection />
      <div className="library-books-grid mt-8">
        {sampleBooks.map((book) => (
          <BookCard key={book._id} {...book} />
        ))}
      </div>
    </main>
  );
}

export default Page;
