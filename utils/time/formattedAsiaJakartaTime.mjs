const formattedAsiaJakartaTime = ({ param }) => {
  const date = new Date(param);

  const formatter = new Intl.DateTimeFormat("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: false,
  });

  return formatter.format(date);
};

export default formattedAsiaJakartaTime;
