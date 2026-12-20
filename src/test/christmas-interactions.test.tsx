import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { QualityCards, WishSky, WinterOasis } from "@/components/christmas/Experience";

afterEach(cleanup);
describe("Christmas interactions", () => {
 it("turns each quality independently and can turn it back", () => {
  render(<QualityCards/>);
  const heart=screen.getByRole("button",{name:"Deine Herzlichkeit: Botschaft lesen"});
  const care=screen.getByRole("button",{name:"Deine Fürsorge: Botschaft lesen"});
  fireEvent.click(heart);
  expect(heart).toHaveAttribute("aria-pressed","true");
  expect(care).toHaveAttribute("aria-pressed","false");
  fireEvent.click(care);
  expect(heart).toHaveAttribute("aria-pressed","true");
  expect(care).toHaveAttribute("aria-pressed","true");
  fireEvent.click(heart);
  expect(heart).toHaveAttribute("aria-pressed","false");
  expect(care).toHaveAttribute("aria-pressed","true");
 });
 it("counts a discovered wish only once", () => {
  render(<WishSky/>);
  const star=screen.getByRole("button",{name:"Wunsch: Zeit für dich"});
  fireEvent.click(star);fireEvent.click(star);
  expect(screen.getByText("1 von 5 Sternen zum Leuchten gebracht.")).toBeInTheDocument();
 });
 it("allows each candle to be extinguished again", () => {
  render(<WinterOasis snow={28} setSnow={()=>{}}/>);
  const candle=screen.getByRole("button",{name:"Kerze 1 anzünden"});
  fireEvent.click(candle);expect(candle).toHaveAttribute("aria-pressed","true");
  fireEvent.click(candle);expect(candle).toHaveAttribute("aria-pressed","false");
 });
});