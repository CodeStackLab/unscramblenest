import { Link } from 'react-router';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';
import { homeBlocks, homeFaq } from '@/data/home-content';
import { blogPosts } from '@/data/blog-posts';

export function HomeContent() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <section className="home-content" aria-label="Using the word unscrambler">
      <div className="home-sections">
        {homeBlocks.map(block => (
          <article key={block.title} className="home-block">
            <h2>{block.title}</h2>
            {block.paragraphs.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </article>
        ))}
      </div>

      <div className="home-blog-preview">
        <div className="home-blog-header">
          <div>
            <span className="blog-badge">
              <BookOpen size={13} /> Strategy & Guides
            </span>
            <h2>Tournament Word Game Strategies & Anagram Guides</h2>
            <p>
              Master competitive Scrabble tile management, rack balance, high-probability bingo stems, and mental models to unscramble any jumble of letters.
            </p>
          </div>
          <Link to="/blog" className="view-all-link">
            Explore all guides <ArrowRight size={14} />
          </Link>
        </div>

        <div className="home-blog-grid">
          {featuredPosts.map(post => (
            <article key={post.slug} className="blog-card">
              <Link to={`/blog/${post.slug}`} className="card-image-link" tabIndex={-1} aria-hidden="true">
                <img
                  src={post.heroImage}
                  alt={post.heroImageAlt || post.title}
                  loading="lazy"
                  width={400}
                  height={250}
                />
                <span className="card-category">{post.category}</span>
              </Link>
              <div className="card-body">
                <div className="card-meta">
                  <span>
                    <Clock size={12} /> {post.readTime}
                  </span>
                  <span>·</span>
                  <span>{post.wordCount.toLocaleString()} words</span>
                </div>
                <h3>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="read-link">
                  Read guide <ArrowRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="home-strategy-directory" aria-label="Curated word strategy library">
          <div className="home-directory-header">
            <h3>Complete Word Strategy &amp; Lexicon Directory</h3>
            <div className="home-directory-pages">
              <Link to="/blog">Page 1</Link>
              <Link to="/blog?page=2">Page 2</Link>
              <Link to="/blog?page=3">Page 3</Link>
              <Link to="/blog?page=4">Page 4</Link>
            </div>
          </div>
          <div className="home-directory-grid">
            <div>
              <h4>Tile &amp; Rack Mastery</h4>
              <ul>
                <li><Link to="/blog/essential-2-letter-words-scrabble-guide">All 107 Two-Letter Words Guide</Link></li>
                <li><Link to="/blog/q-without-u-words-complete-list-strategy">Q Words Without U Survival List</Link></li>
                <li><Link to="/blog/high-scoring-j-q-x-z-tile-strategies">High-Scoring J, Q, X, Z Tile Plays</Link></li>
                <li><Link to="/blog/blank-tile-equity-when-to-play-vs-when-to-hold">Blank Tile Equity &amp; Wildcard Valuation</Link></li>
                <li><Link to="/blog/common-vowel-dumps-managing-excess-a-e-i-o-u">Managing Excess Vowel Dumps</Link></li>
              </ul>
            </div>
            <div>
              <h4>Bingo &amp; Board Tactics</h4>
              <ul>
                <li><Link to="/blog/mastering-7-letter-bingos-stems-suffixes">Mastering 7-Letter Bingo Stems</Link></li>
                <li><Link to="/blog/high-probability-8-letter-bingos-scrabble-tournament">8-Letter Bingos &amp; Extension Hooks</Link></li>
                <li><Link to="/blog/parallel-word-play-scoring-multiple-words-one-turn">Parallel Word Play for 50+ Points</Link></li>
                <li><Link to="/blog/scrabble-board-geography-hotspots-and-defensive-play">Board Geography &amp; Defensive Play</Link></li>
                <li><Link to="/blog/endgame-tile-tracking-and-opponent-rack-deduction">Endgame Tile Tracking &amp; Deduction</Link></li>
              </ul>
            </div>
            <div>
              <h4>Wordle, Solvers &amp; Tools</h4>
              <ul>
                <li><Link to="/anagram-solver">Anagram Solver (Exact Length)</Link></li>
                <li><Link to="/word-unscrambler-with-blanks">Word Unscrambler With Blank Tiles</Link></li>
                <li><Link to="/5-letter-word-finder">5-Letter Word Finder for Wordle</Link></li>
                <li><Link to="/blog/how-wordle-algorithms-solve-puzzles-in-three-guesses">Information Theory of Wordle Starters</Link></li>
                <li><Link to="/dictionary">Dictionary Source &amp; Licensing</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="home-faq">
        <h2>Frequently asked questions</h2>
        <div className="home-faq-list">
          {homeFaq.map(item => (
            <article key={item.q} className="home-faq-item">
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
