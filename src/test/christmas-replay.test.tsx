import { createElement } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/index";

afterEach(()=>{cleanup();vi.restoreAllMocks();});

describe("Christmas replay",()=>{
 it("restarts the whole gift, clearing surprises, letter, snow, music and motion settings",()=>{
  let scene=5;
  const navigate=vi.fn(()=>Promise.resolve());
  vi.spyOn(Route,"useSearch").mockImplementation(()=>({scene}));
  vi.spyOn(Route,"useNavigate").mockReturnValue(navigate);
  vi.spyOn(window,"scrollTo").mockImplementation(()=>{});
  const Gift=Route.options.component;
  if(!Gift)throw new Error("Missing Christmas route component");
  const view=render(createElement(Gift));
  const go=(next:number)=>{scene=next;view.rerender(createElement(Gift));};
  fireEvent.change(screen.getByRole("slider",{name:"Schneestärke"}),{target:{value:"56"}});
  fireEvent.change(screen.getByRole("slider",{name:"Lautstärke"}),{target:{value:"73"}});
  fireEvent.click(screen.getByRole("checkbox",{name:"Animationen pausieren"}));
  fireEvent.click(screen.getByRole("button",{name:"Musikquelle & Wiedergabe"}));
  go(1);
  fireEvent.click(screen.getByRole("button",{name:"Ich hab Bauchweh."}));
  expect(screen.getByText("Ein Tässchen Tee und die Welt sieht schon wieder besser aus.")).toBeInTheDocument();
  go(3);
  fireEvent.click(screen.getByRole("button",{name:"Weihnachtsbrief öffnen"}));
  expect(screen.getByText("Liebe Mel,")).toBeInTheDocument();
  go(6);
  fireEvent.click(screen.getByRole("button",{name:"Kleines Geschenk öffnen"}));
  fireEvent.click(screen.getByRole("button",{name:"Nochmal ansehen"}));
  expect(navigate).toHaveBeenCalledWith({to:"/",search:{scene:0}});
  expect(screen.getByRole("slider",{name:"Lautstärke"})).toHaveValue("40");
  expect(screen.getByRole("checkbox",{name:"Animationen pausieren"})).not.toBeChecked();
  expect(screen.queryByTitle("Weihnachtliche Hintergrundmusik auf YouTube")).not.toBeInTheDocument();
  expect(screen.queryByText("Mei Mei schickt dir ein High Five. Und einen Weihnachtsknuddler. 🐾")).not.toBeInTheDocument();
  go(1);
  expect(screen.queryByText("Ein Tässchen Tee und die Welt sieht schon wieder besser aus.")).not.toBeInTheDocument();
  go(3);
  expect(screen.getByRole("button",{name:"Weihnachtsbrief öffnen"})).toBeInTheDocument();
  go(5);
  expect(screen.getByRole("slider",{name:"Schneestärke"})).toHaveValue("28");
  expect(screen.getByRole("button",{name:"Kerze 1 anzünden"})).toHaveAttribute("aria-pressed","false");
 });
});