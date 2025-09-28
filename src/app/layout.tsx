"use client";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import BasicLayout from "@/layouts/BasicLayout";
import React, { useCallback, useEffect } from "react";
import "./globals.css";
import { Provider, useDispatch } from "react-redux";
import store, { AppDispatch } from "@/stores";
import { getLoginUserUsingGet } from "@/api/userController";
import { setLoginUser } from "@/stores/loginUser";
import AccessLayout from "@/access/AccessLayout";

/**
 * 全局初始化逻辑
 * @param children
 * @constructor
 */
const InitLayout: React.FC<
  Readonly<{
    children: React.ReactNode;
  }>
> = ({ children }) => {
  const dispatch = useDispatch<AppDispatch>();
  /**
   * 全局初始化函数，有全局单词调用的代码，都可以写到这里
   */
  // 初始化全局用户状态
  const doInitLoginUser = useCallback(async () => {
    const res = await getLoginUserUsingGet();
    if (res.data) {
      // 更新全局用户状态
      dispatch(setLoginUser(res.data));
    } else {
      // 用于测试
      // setTimeout(() => {
      //   const testUser = {
      //     userName: "测试用户",
      //     userProfile: "暂无简介",
      //     userAvatar: "/assets/logo.png",
      //     userRole: ACCESS_ENUM.ADMIN
      //   };
      //   dispatch(setLoginUser(testUser));
      // }, 3000);
    }
    console.log("init...");
  }, []);
  useEffect(() => {
    doInitLoginUser();
  }, []);
  return children;
};
export default function RootLayout({
                                     children
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
    <body>
    <AntdRegistry>
      <Provider store={store}>
        <InitLayout>
          <BasicLayout>
            <AccessLayout>
              {children}
            </AccessLayout>
          </BasicLayout>
        </InitLayout>
      </Provider>
    </AntdRegistry>
    </body>
    </html>
  );
}
