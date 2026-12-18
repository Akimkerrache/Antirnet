import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react"; // (install lucide-react if not present: npm i lucide-react)
import PropTypes from "prop-types";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function MonthNavigator({ selectedDate, onPrevious, onNext }) {
  const monthName = monthNames[selectedDate.getMonth()];
  const year = selectedDate.getFullYear();

  return (
    <div className="flex w-full items-center justify-between gap-2 rounded-xl border bg-card p-2.5 sm:p-4">
      <Button
        variant="outline"
        size="sm"
        onClick={onPrevious}
        aria-label="Previous period"
        className="shrink-0 gap-1 px-2 sm:gap-2 sm:px-3"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Previous</span>
      </Button>

      <div className="text-center">
        <h3 className="text-base font-semibold tracking-tight sm:text-xl">
          {monthName} {year}
        </h3>
        <p className="hidden text-sm text-muted-foreground sm:block">Monthly Performance</p>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={onNext}
        aria-label="Next period"
        className="shrink-0 gap-1 px-2 sm:gap-2 sm:px-3"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}

export default MonthNavigator;

MonthNavigator.propTypes = {
  selectedDate: PropTypes.instanceOf(Date).isRequired,
  onPrevious: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
};
