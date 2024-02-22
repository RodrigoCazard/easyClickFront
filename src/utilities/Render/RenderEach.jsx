import { Children } from "react";

export const RenderEach = ({ render, of }) =>
      Children.toArray(of.map((item, index) => render(item, index)));

