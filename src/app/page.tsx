import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";

// TODO: 더미 값입니다. 실제 프로필 정보와 링크로 교체하세요.
const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  imageSrc: "/profile.svg",
};

const links = [
  { title: "GitHub", url: "https://github.com" },
  { title: "LinkedIn", url: "https://www.linkedin.com" },
  { title: "Blog", url: "https://example.com" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-14">
      <Profile {...profile} />
      <ul className="mt-10 flex flex-col gap-6">
        {links.map((link) => (
          <li key={link.url}>
            <LinkCard title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
    </main>
  );
}
