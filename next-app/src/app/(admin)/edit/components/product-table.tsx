"use client";
import { ExpandedState } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Category,
  Product,
  useProductFormStore,
} from "@/hooks/product-menu-strore";
import {
  columnFilteringFeature,
  createColumnHelper,
  createExpandedRowModel,
  createFilteredRowModel,
  createPaginatedRowModel,
  rowExpandingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import {
  ChevronDown,
  ChevronRight,
  MoreHorizontal,
  SquarePen,
  Trash,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import EditCategoryDialog from "./edit-category-dialog";
import DeleteDialog from "./delete-dialog";

export type TableRowData = (Category | Product) & { subRows?: TableRowData[] };

const features = tableFeatures({
  columnFilteringFeature,
  rowExpandingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  expandedRowModel: createExpandedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
});

const columnHelper = createColumnHelper<typeof features, TableRowData>();

function ProductTable() {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false);
  const [isProduct, setIsProduct] = useState<boolean>(false);
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const router = useRouter();
  const {
    categories,
    fetchCategory,
    setEditProduct,
    setEditCategory,
    setDeleteProduct,
    setDeleteCategory,
    productsByCategory,
    loadingCategoriesById,
    fetchProductsByCategory,
  } = useProductFormStore();

  console.log("Check 1, melihat data yg di fetch ", productsByCategory[2]);

  useEffect(() => {
    fetchCategory();
  }, [fetchCategory]);

  const columns = useMemo(
    () =>
      columnHelper.columns([
        columnHelper.accessor("name", {
          header: ({ table }) => (
            <div className="flex items-center gap-2">
              <Checkbox
                checked={table.getIsAllRowsSelected()}
                onCheckedChange={() =>
                  table.getToggleAllRowsSelectedHandler()({
                    target: { checked: !table.getIsAllRowsSelected() },
                  })
                }
              />
              <Button
                variant="ghost"
                onClick={table.getToggleAllRowsExpandedHandler()}
              >
                {table.getIsAllRowsExpanded() ? (
                  <ChevronDown />
                ) : (
                  <ChevronRight />
                )}
              </Button>
              <span>Category</span>
            </div>
          ),
          cell: ({ row, getValue }) => {
            const categoryId = row.original.id;
            const isRowLoading = loadingCategoriesById[categoryId];

            const handleToggleExpand = async (e: React.MouseEvent) => {
              e.stopPropagation();
              const isExpending = !row.getIsExpanded();
              // Jika mau buka DAN data produk belum pernah di-fetch sebelumnya
              if (isExpending) {
                await fetchProductsByCategory(categoryId);
              }
              row.toggleExpanded();
            };

            return (
              <div
                className="flex items-center gap-2"
                style={{ paddingLeft: `${row.depth * 1.5}rem` }}
              >
                <Checkbox
                  checked={
                    row.getIsSelected() ||
                    (row.getCanSelectSubRows() && row.getIsAllSubRowsSelected())
                  }
                  onCheckedChange={() =>
                    row.getToggleSelectedHandler()({
                      target: { checked: !row.getIsSelected() },
                    })
                  }
                />
                {row.depth === 0 ? (
                  <Button
                    variant="ghost"
                    onClick={handleToggleExpand}
                    disabled={isRowLoading}
                  >
                    {isRowLoading ? (
                      <span className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    ) : row.getIsExpanded() ? (
                      <ChevronDown />
                    ) : (
                      <ChevronRight />
                    )}
                  </Button>
                ) : (
                  <span />
                )}
                {row.depth === 0 ? (
                  <span className="font-bold">{getValue<string>()}</span>
                ) : (
                  <span> </span>
                )}
              </div>
            );
          },
        }),
        columnHelper.display({
          id: "productName",
          header: "Product",
          cell: ({ row }) => {
            if (row.depth > 0) {
              return <span>{row.original.name}</span>;
            }
            return <span> </span>;
          },
        }),
        columnHelper.accessor("price" as keyof Product, {
          header: "Price",
          cell: ({ row, getValue }) => {
            if (row.depth === 0) {
              return <span> </span>;
            }
            const val = getValue<string>();
            if (!val) return "_";
            const formatIdr = new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
            }).format(parseFloat(val));
            return <span>{formatIdr}</span>;
          },
        }),
        columnHelper.display({
          id: "status",
          header: "Status",
          cell: ({ row }) => {
            if (row.depth === 0) {
              const category = row.original as Category;
              const active = category.is_active;

              return (
                <Badge
                  variant="outline"
                  className={`${active ? "" : "bg-red-500/10"} flex items-center gap-3`}
                >
                  <span
                    className={`size-2 rounded-full shadow-lg ${active ? "bg-green-500 shadow-green-500/50" : "bg-red-600 shadow-red-600/50"}`}
                  />
                  <span>{active ? "Active" : "Inactive"}</span>
                </Badge>
              );
            }

            const product = row.original as Product;
            const available = product.is_available;
            return (
              <Badge
                variant="outline"
                className={`${available ? "" : "bg-red-500/10"} flex items-center gap-3`}
              >
                <span
                  className={`size-2 rounded-full shadow-lg ${available ? "bg-green-500 shadow-green-500/50" : "bg-red-600 shadow-red-600/50"}`}
                />
                <span>{available ? "Available" : "Unavailable"}</span>
              </Badge>
            );
          },
        }),
        columnHelper.display({
          id: "action",
          cell: ({ row }) => {
            const productCell = row.original as Product;
            const categoryCell = row.original as Category;
            const productRow = row.depth > 0;
            const handleEditProduct = (product: Product) => {
              setEditProduct(product);
              router.push("/edit/menu-form");
            };
            const handleEditCategory = (category: Category) => {
              setEditCategory(category);
              setIsEditDialogOpen(true);
            };
            const handleDeleteProduct = (product: Product) => {
              setDeleteProduct(product);
              setIsDeleteDialogOpen(true);
              setIsProduct(true);
            };
            const handleDeleteCategory = (category: Category) => {
              setDeleteCategory(category);
              setIsDeleteDialogOpen(true);
            };
            return (
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost">
                      <MoreHorizontal />
                    </Button>
                  }
                />
                <DropdownMenuContent align="end">
                  {row.depth === 0 ? (
                    <DropdownMenuItem>
                      {categoryCell.is_active ? "Diactivate" : "Activate"}
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem>
                      {productCell.is_available ? "Diactivate" : "Activate"}
                    </DropdownMenuItem>
                  )}
                  {productRow ? (
                    <DropdownMenuItem
                      onClick={() => handleEditProduct(productCell)}
                    >
                      <SquarePen />
                      Edit
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem
                      onClick={() => handleEditCategory(categoryCell)}
                    >
                      <SquarePen />
                      Edit
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={() =>
                      productRow
                        ? handleDeleteProduct(productCell)
                        : handleDeleteCategory(categoryCell)
                    }
                  >
                    <Trash />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            );
          },
        }),
      ]),
    [
      fetchProductsByCategory,
      loadingCategoriesById,
      router,
      setDeleteProduct,
      setEditCategory,
      setEditProduct,
    ],
  );

  type CategoryWithSubRows = Category & {
    subRows: Product[] | null;
  };

  const tableData = useMemo<CategoryWithSubRows[]>(
    () =>
      categories.map((category) => ({
        ...category,
        subRows: productsByCategory[category.id] ?? [],
      })),
    [categories, productsByCategory],
  );

  const isTableData: number | undefined = tableData.find((c) => c.id === 2)
    ?.subRows.length;
  console.log("Check 2, melihat panjang product yg diterima", isTableData);

  const table = useTable(
    {
      features,
      columns,
      data: tableData,
      state: { expanded },
      onExpandedChange: setExpanded,
      getSubRows: (row) => {
        if ("slug" in row) {
          return (productsByCategory[row.id] || []) as TableRowData[];
        }
        return undefined;
      },
      getRowCanExpand: (row) => row.depth === 0,
      autoResetExpanded: false,
      autoResetPageIndex: false,
    },
    (state) => state,
  );
  const check3: number[] | undefined = table
    .getCoreRowModel()
    .rows.map((r) => r.subRows.length);
  console.log("check 3, melihat apakah subRows telah terisi ", check3);

  return (
    <>
      <EditCategoryDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
      />
      <DeleteDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        isProduct={isProduct}
        setIsProduct={setIsProduct}
      />
      <div className="rounded-md bg-muted border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className={row.depth === 0 ? "bg-muted/30" : ""}
                >
                  {row.getAllCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center">
                  No Data Available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="py-4 flex items-center gap-2">
        <Button
          variant="outline"
          onClick={() => table.firstPage()}
          disabled={!table.getCanPreviousPage()}
        >
          First Page
        </Button>

        <Button
          variant="outline"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Prev Page
        </Button>

        <Button
          variant="outline"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next Page
        </Button>

        <Button
          variant="outline"
          onClick={() => table.lastPage()}
          disabled={!table.getCanNextPage()}
        >
          Last Page
        </Button>

        <div className="mx-2 space-x-1">
          <span>Page</span>
          <strong>
            {(table.state.pagination.pageIndex + 1).toLocaleString()} of{" "}
            {table.getPageCount().toLocaleString()}
          </strong>
        </div>

        <div className="flex items-center mx-2">
          <span className="w-36">Go to Page:</span>
          <Input
            type="number"
            min="1"
            max={table.getPageCount()}
            value={table.state.pagination.pageIndex + 1}
            onChange={(e) => {
              const page = e.target.value ? Number(e.target.value) - 1 : 0;
              table.setPageIndex(page);
            }}
          />
        </div>

        <Select
          value={`${table.state.pagination.pageSize}`}
          onValueChange={(value) => {
            table.setPageSize(Number(value));
          }}
        >
          <SelectTrigger className="h-8 w-17.5">
            <SelectValue placeholder={table.state.pagination.pageSize} />
          </SelectTrigger>
          <SelectContent side="top">
            {[10, 20, 25, 30, 40, 50].map((pageSize) => (
              <SelectItem key={pageSize} value={`${pageSize}`}>
                {pageSize}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </>
  );
}

export default ProductTable;
