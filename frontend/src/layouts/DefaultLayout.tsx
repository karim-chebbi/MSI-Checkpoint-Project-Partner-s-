import React, {type PropsWithChildren, useEffect} from "react";
import MainHeader from "../components/MainHeader";
import Box from "@mui/material/Box";
import NewsLetterSection from "../components/NewsLetterSection.tsx";
import MainFooter from "../components/MainFooter.tsx";
import useAuth from "../hooks/useAuth.ts";

const DefaultLayout = (props: PropsWithChildren) => {
  const {isAuthenticated, initAuth} = useAuth();
  const hasAttemptedAuth = React.useRef(false);

  useEffect(() => {
    if (!isAuthenticated && !hasAttemptedAuth.current) {
      initAuth();
    }
    hasAttemptedAuth.current = true;
  }, [isAuthenticated]);

  return (
    <section>
      <MainHeader/>
      <Box minHeight={'50vh'}>
        {props.children}
      </Box>
      <NewsLetterSection/>
      <MainFooter/>
    </section>
  )
}

export function withDefaultLayout<T extends React.JSX.IntrinsicAttributes = Record<string, any>>(Component: React.ComponentType) {
  return (props: T) => (
    <DefaultLayout>
      <Component {...props} />
    </DefaultLayout>
  );
}

export default DefaultLayout;