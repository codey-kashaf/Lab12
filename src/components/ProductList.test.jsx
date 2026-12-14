import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import ProductList from "./ProductList";
import { CartProvider } from "../context/CartContext";

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Headphones", price: 59.99 },
  { id: 3, name: "Keyboard", price: 29.5 },
];

const setup = () =>
  render(
    <CartProvider>
      <ProductList products={products} />
    </CartProvider>
  );

describe("ProductList", () => {
  it("renders product names and prices", () => {
    setup();
    expect(screen.getByText("Laptop")).toBeInTheDocument();
    expect(screen.getByText("$999")).toBeInTheDocument();
    expect(screen.getByText("Headphones")).toBeInTheDocument();
    expect(screen.getByText("$59.99")).toBeInTheDocument();
    expect(screen.getByText("Keyboard")).toBeInTheDocument();
    expect(screen.getByText("$29.5")).toBeInTheDocument();
  });

  it("filters products using the search input", async () => {
    setup();
    await userEvent.type(screen.getByPlaceholderText("Search products"), "lap");
    expect(screen.getByText("Laptop")).toBeInTheDocument();
    expect(screen.queryByText("Keyboard")).not.toBeInTheDocument();
  });

  it("adds a product to the cart when button is clicked", async () => {
    setup();
    expect(screen.getByText("Cart items: 0")).toBeInTheDocument();
    await userEvent.click(screen.getAllByText("Add to Cart")[0]);
    expect(screen.getByText("Cart items: 1")).toBeInTheDocument();
  });
});