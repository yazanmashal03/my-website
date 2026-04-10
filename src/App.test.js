import { render, screen, within } from "@testing-library/react";
import App from "./App";

test("renders primary navigation", () => {
  render(<App />);

  const navigation = screen.getByRole("navigation", { name: /main navigation/i });

  expect(screen.getByRole("link", { name: /yazan mash'al home/i })).toBeInTheDocument();
  expect(within(navigation).getByRole("link", { name: /^projects$/i })).toBeInTheDocument();
});
