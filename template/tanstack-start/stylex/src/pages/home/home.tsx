import { Box, Heading } from "@/lib/ui";
import { ja } from "@/shared/lang/ja";
import { Link } from "@tanstack/react-router";
import homePageStyle from "./home.stylex";

function HomeLayout() {
    return (
        <Box as="main" className={homePageStyle.pageRoot}>
            <Box as="section" className={homePageStyle.container}>
                <Heading className={homePageStyle.heading}>{ja.app.home.title}</Heading>
                <p className={homePageStyle.description}>{ja.app.home.description}</p>

                <ul className={homePageStyle.navList}>
                    <li>
                        <Link className={homePageStyle.navItemLink} to="/react-fetch">
                            {ja.app.home.toReactFetch}
                        </Link>
                    </li>
                    <li>
                        <Link className={homePageStyle.navItemLink} to="/ssr">
                            {ja.app.home.toSsr}
                        </Link>
                    </li>
                    <li>
                        <Link className={homePageStyle.navItemLink} to="/tanstack-query">
                            {ja.app.home.toTanstackQuery}
                        </Link>
                    </li>
                </ul>
            </Box>
        </Box>
    );
}

export default HomeLayout;
