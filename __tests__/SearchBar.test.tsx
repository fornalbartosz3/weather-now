import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchBar } from "@/components/SearchBar";

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

jest.mock("@/lib/hooks/use-city-search", () => ({
  useCitySearch: (query: string) => ({
    data: query.length >= 2 ? [{ name: "Bydgoszcz", country: "PL", coords: { lat: 53.12, lon: 18.0 } }] : [],
    isLoading: false,
    isError: false,
  }),
}));

test("renderuje input z placeholderem", () => {
  render(<SearchBar />);
  expect(screen.getByPlaceholderText("Wyszukaj miasto...")).toBeInTheDocument();
});

test("nie pokazuje dropdown przy pustym input", () => {
  render(<SearchBar />);
  expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
});

test("pokazuje wyniki po wpisaniu miasta", async () => {
  render(<SearchBar />);
  const input = screen.getByPlaceholderText("Wyszukaj miasto...");
  await userEvent.type(input, "By");
  expect(screen.getByText(/Bydgoszcz/)).toBeInTheDocument();
});
