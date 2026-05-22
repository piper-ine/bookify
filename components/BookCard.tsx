import { BookCardProps } from '@/types';
import Image from 'next/image';
import Link from 'next/link';


const BookCard = ({ title, author, coverURL, slug }: BookCardProps) => {
    const coverSrc = coverURL || "/assets/book.png";

    return (
        <Link href={`/books/${slug}`} className="block">
            <article className='book-card'>
                <figure className='book-card'>
                    <div className="book-card-spine" />
                    <div className='book-card-cover-wrapper'>
                        <Image
                            src={coverSrc}
                            alt={`${title} cover`}
                            width={133}
                            height={200}
                            className="book-card-cover"
                            sizes="(min-width: 1280px) 20vw, (min-width: 768px) 25vw, 50vw"
                        />
                    </div>
                </figure>
                <figcaption className='book-card-meta'>
                    <h3 className='book-card-title'>{title}</h3>
                    <p className="book-card-author">{author}</p>
                </figcaption>
            </article>
        </Link>
    );
}

export default BookCard;
