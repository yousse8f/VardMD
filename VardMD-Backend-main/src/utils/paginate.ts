import { Prisma } from "@prisma/client";
import { ParsedQs } from "qs";

interface PaginateOptions {
  page?: string | string[] | number | ParsedQs | ParsedQs[];
  limit?: string | string[] | number | ParsedQs | ParsedQs[];
  sortBy?: string | string[] | ParsedQs | ParsedQs[];
  order?: "asc" | "desc" | string | string[] | ParsedQs | ParsedQs[];
  search?: string | string[] | ParsedQs | ParsedQs[];
  searchFields?: string[];
  filters?: Record<string, any>;
}

export async function paginate<ModelType>(
  prismaModel: any,
  options: PaginateOptions,
  include?: any
) {
  // ---------------- Safe extraction helper ----------------
  const extract = (
    param: string | string[] | number | ParsedQs | ParsedQs[] | undefined
  ): string | undefined => {
    if (Array.isArray(param)) return param[0] as string;
    if (typeof param === "object" && param !== null) return undefined;
    if (param === undefined || param === null) return undefined;
    return String(param);
  };

  // ---------------- Pagination values ----------------
  const pageNumber = Math.max(Number(extract(options.page)) || 1, 1);
  const pageSize = Math.max(Number(extract(options.limit)) || 10, 1);
  const skip = (pageNumber - 1) * pageSize;

  // ---------------- Sorting & Search ----------------
  const sortBy = extract(options.sortBy) || "createdAt";
  const order =
    extract(options.order)?.toLowerCase() === "asc" ? "asc" : "desc";
  const search = extract(options.search);

  // ---------------- Build WHERE ----------------
  const where: any = { ...(options.filters || {}) };

  if (search && options.searchFields?.length) {
    where.OR = options.searchFields.map((field) => ({
      [field]: { contains: search, mode: "insensitive" },
    }));
  }

  // ---------------- Build ORDER BY ----------------
  const orderBy: any = {};
  if (sortBy) orderBy[sortBy] = order;

  // ---------------- Fetch total and docs ----------------
  const [totalDocs, docs] = await Promise.all([
    prismaModel.count({ where }),
    prismaModel.findMany({
      where,
      skip,
      take: pageSize,
      orderBy,
      include,
    }),
  ]);

  // ---------------- Pagination Meta ----------------
  const totalPages = Math.ceil(totalDocs / pageSize);
  const nextPage = pageNumber < totalPages ? pageNumber + 1 : null;
  const prevPage = pageNumber > 1 ? pageNumber - 1 : null;

  const meta = {
    totalDocs,
    limit: pageSize,
    page: pageNumber,
    totalPages,
    nextPage,
    prevPage,
    hasNextPage: nextPage !== null,
    hasPrevPage: prevPage !== null,
    pagingCounter: skip + 1,
  };

  return { docs, meta };
}
