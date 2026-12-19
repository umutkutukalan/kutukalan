import { BsGithub, BsLinkedin } from "react-icons/bs";
import { sahne } from "../../../utils";

const SocialPlatform = () => {
  const links = [
    {
      name: "github",
      href: "https://github.com/umutkutukalan",
    },
    {
      name: "linkedin",
      href: "https://tr.linkedin.com/in/umutkutukalan",
    },
    {
      name: "sahnesen",
      href: "https://sahnesen.com/kisi/sahnesen",
    },
  ];

  return (
    <ul className="flex items-center gap-3 px-1">
      {links.map((link, idx) => (
        <li key={idx}>
          <a
            href={link.href}
            className="w-6 h-6 flex items-center justify-center"
          >
            {link.name === "github" && <BsGithub className="w-full h-full" />}
            {link.name === "linkedin" && (
              <BsLinkedin className="w-full h-full" />
            )}
            {link.name === "sahnesen" && (
              <img src={sahne} alt="" className="w-full h-full object-cover" />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialPlatform;
