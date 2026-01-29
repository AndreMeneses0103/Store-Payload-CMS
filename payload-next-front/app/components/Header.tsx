const Header = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_PAYLOAD_URL}/api/globals/store`, {
        cache: "no-store",
    });

    if (!res.ok) {
        console.log(res)
        throw new Error("Erro ao buscar store");
    }

    const store = await res.json();

    return (
        <div
            className="
        flex items-center justify-center
        py-15
        bg-[#606c38]
        bg-cover
        bg-center
      "
        >
            <p
                className="
    font-sans
    font-extrabold
    text-4xl
    text-[#fefae0]
    [text-shadow:1px_1px_0_#000,-1px_1px_0_#000,1px_-1px_0_#000,-1px_-1px_0_#000]
  "
            >
                {store.title}
            </p>
        </div>
    );
};

export default Header;
