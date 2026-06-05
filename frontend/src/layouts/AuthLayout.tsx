import React, {type PropsWithChildren} from "react";
import MainHeader from "../components/MainHeader";
import Box from "@mui/material/Box";
import MainFooter from "../components/MainFooter.tsx";

const AuthLayout = (props: PropsWithChildren) => {
  return (
    <section>
      <MainHeader showOnlyLogo/>
      <Box>
        {props.children}
      </Box>
      <MainFooter/>
    </section>
  )
}

export function withAuthLayout<T extends React.JSX.IntrinsicAttributes = Record<string, any>>(Component: React.ComponentType) {
  return (props: T) => (
    <AuthLayout>
      <Component {...props} />
    </AuthLayout>
  );
}

export default AuthLayout;