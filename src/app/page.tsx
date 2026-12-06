import Container from "@/components/layout/Container";
import Hero from "@/components/home/Hero";
import FeaturedPosts from "@/components/home/FeaturedPosts";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <Container>
      <Hero />
      <div className="pb-8">
        <FeaturedPosts posts={posts} />
      </div>
    </Container>
  );
}
