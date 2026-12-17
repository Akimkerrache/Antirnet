import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react"; // (install lucide-react if not present: npm i lucide-react)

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
    <div className="flex items-center justify-between bg-card border rounded-xl p-4">
      <Button
        variant="outline"
        size="sm"
        onClick={onPrevious}
        className="flex items-center gap-2"
      >
        <ChevronLeft className="w-4 h-4" />
        Previous
      </Button>

      <div className="text-center">
        <h3 className="text-2xl font-semibold tracking-tight">
          {monthName} {year}
        </h3>
        <p className="text-sm text-muted-foreground">Monthly Performance</p>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={onNext}
        className="flex items-center gap-2"
      >
        Next
        <ChevronRight className="w-4 h-4" />
      </Button>
    </div>
  );
}

export default MonthNavigator;
