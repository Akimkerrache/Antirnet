import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import PropTypes from "prop-types";

function DataTable({
  data = [],
  columns = [],
  searchPlaceholder = "Search...",
  filterKey = "title",
  itemsPerPage = 5,
  addButtonLabel = "Add New",
  onAddClick,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredData = data.filter((item) =>
    String(item[filterKey] || "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between py-4">
        <Input
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full sm:max-w-sm"
        />

        {onAddClick && (
          <Button className="w-full sm:w-auto" onClick={onAddClick}>
            {addButtonLabel}
          </Button>
        )}
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden md:block border rounded-lg overflow-x-auto">
        <Table className="min-w-[900px]">
          <TableHeader className="sticky top-0 bg-background z-10">
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column.key}>{column.header}</TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <TableRow key={item._id || item.id}>
                  {columns.map((column) => (
                    <TableCell key={column.key}>
                      {column.render
                        ? column.render(item)
                        : (item[column.key] ?? "-")}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-muted-foreground"
                >
                  No results found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* MOBILE CARDS */}
      <div className="grid gap-4 md:hidden">
        {paginatedData.length > 0 ? (
          paginatedData.map((item) => (
            <div
              key={item._id || item.id}
              className="border rounded-xl p-4 shadow-sm bg-white"
            >
              {columns.map((column) => {
                if (column.key === "actions") {
                  return (
                    <div key={column.key} className="mt-3 flex gap-2 flex-wrap">
                      {column.render(item)}
                    </div>
                  );
                }

                return (
                  <div
                    key={column.key}
                    className="flex justify-between py-1 text-sm"
                  >
                    <span className="text-muted-foreground">
                      {column.header}
                    </span>
                    <span className="font-medium text-right">
                      {column.render
                        ? column.render(item)
                        : (item[column.key] ?? "-")}
                    </span>
                  </div>
                );
              })}
            </div>
          ))
        ) : (
          <div className="text-center text-muted-foreground py-10">
            No results found.
          </div>
        )}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between pt-4 text-sm gap-3">
          <div className="text-muted-foreground text-center sm:text-left">
            Showing {(currentPage - 1) * itemsPerPage + 1}-
            {Math.min(currentPage * itemsPerPage, filteredData.length)} of{" "}
            {filteredData.length}
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
            >
              Prev
            </Button>

            <span className="font-medium">
              {currentPage}/{totalPages}
            </span>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
DataTable.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object),
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      header: PropTypes.string.isRequired,
      render: PropTypes.func,
    }),
  ),
  searchPlaceholder: PropTypes.string,
  filterKey: PropTypes.string,
  itemsPerPage: PropTypes.number,
  addButtonLabel: PropTypes.string,
  onAddClick: PropTypes.func,
};

export default DataTable;
