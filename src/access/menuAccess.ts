import { menus } from "../../config/menus";
import checkAccess from "@/access/checkAccess";
import ACCESS_ENUM from "@/access/accessEnum";

/**
 * 获取当前登录用户可访问的菜单
 * @param loginUser
 * @param menuItems
 */
const getAccessibleMenus = (
  loginUser: API.LoginUserVO,
  menuItems = menus
) => {
  return menuItems.filter((item) => {
    // 获取当前菜单需要的权限
    const needAccess = item.access ?? ACCESS_ENUM.NOT_LOGIN;
    // 校验权限
    const canAccess = checkAccess(loginUser, needAccess);
    if (!canAccess) {
      return false;
    }
    // 递归处理子菜单
    if (item.children) {
      item.children = getAccessibleMenus(loginUser, item.children);
    }
    return true;
  });
};

export default getAccessibleMenus;