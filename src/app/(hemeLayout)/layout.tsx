import Footer from "@/Component/Footer";
import Navbar from "@/Component/Navbar";
import { AuthOptions } from "@/Servise/actions/AuthOptions";
import { getServerSession } from "next-auth";

const layout = async ({children}:{children: React.ReactNode}) => {
    const session = await getServerSession(AuthOptions);
    return (
        <div>
            <nav className="w-10/12 mx-auto pl-4">
                <Navbar session={session} />
            </nav>
            <main className="w-10/12 mx-auto min-h-screen">
                {children}
            </main>
            <footer className="bg-[#212E37]">
                <Footer />
            </footer>
        </div>
    );
};

export default layout;