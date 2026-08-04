type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params;

  return (
    <main className="max-w-6xl mx-auto py-20 px-8">
      <h1 className="text-4xl font-bold">
        Product {id}
      </h1>

      <p className="mt-6 text-gray-600">
        This is the product details page.
      </p>
    </main>
  );
}