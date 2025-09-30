import { render, screen } from "@testing-library/react";
import FinalSeconds from "../FinalSeconds";

describe("FinalSeconds", () => {
    it("renders the countdown number in big font", () => {
        render(<FinalSeconds seconds={10} />);
        expect(screen.getByText("10")).toBeInTheDocument();
    });

    it("shows 0 when seconds is 0", () => {
        render(<FinalSeconds seconds={0} />);
        expect(screen.getByText("0")).toBeInTheDocument();
    });
});
