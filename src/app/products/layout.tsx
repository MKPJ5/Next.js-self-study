function Layout({ children }: LayoutProps<"/products">) {
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-center font-sans text-8xl font-semibold">Products</h1>
      <p className="mb-2 max-w-xs text-center font-sans font-light text-gray-400">
        see all avalible Products over here; whether you watch or buy, you welcome
      </p>
      <div className="max-w-5xl bg-red-50">{children}</div>
    </div>
  );
}

export default Layout;
