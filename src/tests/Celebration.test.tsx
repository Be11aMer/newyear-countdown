import { render, screen } from "@testing-library/react";
import Celebration from "../Celebration";

describe("Celebration", () => {
    it("renders Happy New Year text", () => {
        render(<Celebration />);
        expect(screen.getByText(/happy new year/i)).toBeInTheDocument();
    });

    it("includes confetti or fireworks canvas", () => {
        render(<Celebration />);
        // you can check if a canvas or div is rendered
        const canvas = screen.getByTestId("celebration-canvas");
        expect(canvas).toBeInTheDocument();
    });
});
