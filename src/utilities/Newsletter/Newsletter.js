import { fetchUser } from "../../hooks/useFetch/useFetch";
import { toast } from "react-toastify";
const url = import.meta.env.VITE_APP_API_URL_PROD;

export const suscribeNoRegisted = async (email) => {
  try {
    const res = await fetchUser(
      `${url}/users/newsletter/suscribe/noRegisted`,
      "POST",
      null,
      email
    );

    console.log(res);
    toast.success(res.message);
    toast.error(res.errors);
  } catch (error) {
    console.error(error);
  }
};

export const sendNewsletter = async (newsletter) => {
  const formattedNewsletter = {
    title: newsletter.title,
    subtitle: newsletter.subtitle,
    section: {
      header: newsletter.header,
      paragraph: newsletter.paragraph,
      secondParagraph: newsletter.secondParagraph,
    },
    img: newsletter.img,
    imgDescription: newsletter.imgDescription,
    siteURL: newsletter.siteURL,
  };

  try {
    const res = await fetchUser(
      `${url}/users/newsletter/sendEmail`,
      "POST",
      null,
      formattedNewsletter
    );

    console.log(res);
    toast.success(res.message);
    toast.error(res.error);
  } catch (error) {
    console.error(error);
  }
};
