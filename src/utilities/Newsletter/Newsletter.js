import { globalFetch } from "../../hooks/useFetch/useFetch";
import { toast } from "react-toastify";
const url = import.meta.env.VITE_APP_API_URL_PROD;

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const suscribeNoRegisted = async (email) => {
  try {
    const res = await globalFetch(
      `${url}/users/newsletter/suscribe/noRegisted`,
      "POST",
      null,
      email
    );

    if (res.errors) toast.error(res.errors[0] || res.message);
    else toast.success(res.message);
    return res;
  } catch (error) {
    console.error(error);
  }
};

// export const sendNewsletter = async (newsletter) => {
//   const formattedNewsletter = {
//     title: newsletter.title,
//     subtitle: newsletter.subtitle,
//     section: {
//       header: newsletter.header,
//       paragraph: newsletter.paragraph,
//       secondParagraph: newsletter.secondParagraph,
//     },
//     img: newsletter.img,
//     imgDescription: newsletter.imgDescription,
//     siteURL: newsletter.siteURL,
//   };

//   if (!isValidEmail(newsletter.email)) {
//     toast.error("El mail no es valido");
//     throw new Error(newsletter.email);
//   } else {
//     try {
//       const res = await globalFetch(
//         `${url}/users/newsletter/sendEmail`,
//         "POST",
//         null,
//         formattedNewsletter
//       );

//       console.log(res);
//       toast.success(res.message);
//       toast.error(res.error);
//     } catch (error) {
//       console.error(error);
//     }
//   }
// };
