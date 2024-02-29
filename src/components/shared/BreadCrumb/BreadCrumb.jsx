import { Breadcrumbs } from "@material-tailwind/react";
import HomeIcon from "@mui/icons-material/Home";

export default function BreadCrumb({ links }) {
  return (
    <Breadcrumbs separator=">" className="px-12 bg-transparent pt-16">
      <a href="#" className="opacity-60">
        <HomeIcon />
      </a>

      {links.map((link, index) => (
        <a key={index} href={link.url}>
          {link.label}
        </a>
      ))}
    </Breadcrumbs>
  );
}
