import { Link } from "react-router-dom";
import './NavBar.css'
import {Menubar, MenubarContent,MenubarItem,MenubarMenu,MenubarTrigger,} from "@/components/ui/menubar"

function NavBar() {

    let visiblefunction = (e) => {
        console.log(e);
    }

    return (
        <div className="navcontainer">
            <div className="logotitle">
                <div className="logo">
                    <img src="./icons.png" width={25} height={25} alt="logo" />
                </div>
                <div className="title"> <Link to="/">VisualAlgo</Link></div>
            </div>

            <Menubar>
                <MenubarMenu>
                    <MenubarTrigger>Sorting Algorithms</MenubarTrigger>
                    <MenubarContent>
                        <MenubarItem><Link to={`/bubble`}>Bubble-Sort</Link></MenubarItem>
                        <MenubarItem><Link to={`/insert`}>Insertion-Sort</Link></MenubarItem>
                        <MenubarItem><Link to={`/select`}>Selection-Sort</Link></MenubarItem>
                        <MenubarItem><Link to={`/merge`}>Merge-Sort</Link></MenubarItem>
                    </MenubarContent>
                </MenubarMenu>

                <MenubarMenu>
                    <MenubarTrigger>Searching Algorithms</MenubarTrigger>
                    <MenubarContent>
                        <MenubarItem><Link to={`/linear`}>Linear Search</Link></MenubarItem>
                        <MenubarItem><Link to={`/binary`}>Binary Search</Link></MenubarItem>
                    </MenubarContent>
                </MenubarMenu>

                <MenubarMenu>
                    <MenubarTrigger>Graphs Algorithms</MenubarTrigger>
                    <MenubarContent>
                        <MenubarItem><Link to={`/BFS`}>BFS</Link></MenubarItem>
                        <MenubarItem><Link to={`/DFS`}>DFS</Link></MenubarItem>
                    </MenubarContent>
                </MenubarMenu>

            </Menubar>

            <div className="settings">
                {/* <div className="darkmode">Darkmode</div> */}
                <div className="viewsourcecode">
                    <a href="https://github.com/Fluffy-debuger/VisualAlgo.git">
                        View Source Code
                    </a>
                </div>
            </div>
        </div>
    )

}

export default NavBar;