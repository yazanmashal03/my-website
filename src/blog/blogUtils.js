export function formatPostDate(date) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

export function getArchiveLabel(date) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Undated";
  }

  return new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

export function slugifyHeading(value) {
  return value
    .toLowerCase()
    .replace(/\\[a-z]+\{([^}]+)\}/g, "$1")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getPostHeadings(content = "") {
  return [...content.matchAll(/\\(section|subsection)\{([^}]+)\}/g)].map(
    ([, level, title]) => ({
      id: slugifyHeading(title),
      level: level === "section" ? 2 : 3,
      title,
    })
  );
}
