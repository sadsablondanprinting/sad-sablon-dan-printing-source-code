const Footer = async () => {
  return (
    <footer className="bg-gray-300">
      <div className="container mx-auto p-5 flex place-content-between place-items-center">
        <p className="mx-auto flex flex-wrap gap-3 text-lg">
          <span>&copy;</span>

          <span>{new Date().getFullYear()}</span>

          <span className="font-medium">
            {process.env.NEXT_PUBLIC_BRAND_NAME}
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
