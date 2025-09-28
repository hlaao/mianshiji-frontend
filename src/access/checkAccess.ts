import ACCESS_ENUM from "@/access/accessEnum";

/**
 * 检查权限（判断当权用户是否具有某个权限）
 * @param loginUser 当前登录用户
 * @param needAccess 需要的权限
 * @returns boolean 是否具有权限
 */
const checkAccess = (
  loginUser: API.LoginUserVO,
  needAccess: string = ACCESS_ENUM.NOT_LOGIN
) => {

  // 获取当前登录用户的权限
  const loginUserAccess = loginUser?.userRole ?? ACCESS_ENUM.NOT_LOGIN;
  // 无需任何权限
  if (needAccess === ACCESS_ENUM.NOT_LOGIN) {
    return true;
  }
  // 判断当前登录用户是否登录
  if (needAccess === ACCESS_ENUM.USER) {
    // 必须要登录，如果没有登录，表示无权限
    if (loginUserAccess === ACCESS_ENUM.NOT_LOGIN) {
      return false;
    }
  }
  // 判断当前登录用户是否管理员
  if (needAccess === ACCESS_ENUM.ADMIN) {
    // 必须要有管理员权限，如果没有，表示无权限
    if (loginUserAccess !== ACCESS_ENUM.ADMIN) {
      return false;
    }
  }
  return true;
};

export default checkAccess;