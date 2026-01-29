import Image from "next/image";

const Products = async () => {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_PAYLOAD_URL}/api/products`,
        {
            cache: "no-store",
        },
    );

    if (!res.ok) {
        throw new Error("Erro ao buscar produtos");
    }

    const data = await res.json();
    const products = data.docs;

    return (
        <div className="m-10">
            <h2 className="text-2xl font-bold mb-4 text-[#283618]">Products</h2>
            <div className="grid grid-cols-4 gap-10">
                {products.map((product: any) => (
                    <span key={product.id} className="border border-[#dda15e] p-4 rounded-lg bg-[#fefae0]">
                        <div className="w-[400px] h-[300px] mx-auto overflow-hidden bg-white flex items-center justify-center rounded-lg border border-[#dda15e]">
                            <Image
                                src={product.image?.url}
                                alt={product.image?.alt || product.name}
                                width={300}
                                height={300}
                                className="object-cover"
                            />
                        </div>

                        <h3 className="text-xl font-semibold mt-4 text-[#283618]">
                            {product.name}
                        </h3>

                        <p className="text-[#606c38]">{product.description}</p>

                        <span className="font-bold text-[#bc6c25]">R$ {product.price}</span>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default Products;
