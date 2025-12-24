import request from '@/utils/request'

// 用户注册
export const userRegisterService = ({ username, password, repassword }) => {
  return request.post('/api/reg', { username, password, repassword })
}
export const userLoginService = ({ username, password }) =>
  request.post('api/login', { username, password })

// 获取用户信息
export const userGetInfoService = () => {
  return request.get('/my/userinfo')
}
//上传头像
export const userUploadAvatarService = (avatar) => request.patch('/my/update/avatar', { avatar })
// 更新用户密码
export const userUpdatePassService = ({ old_pwd, new_pwd, re_pwd }) =>
  request.patch('/my/updatepwd', { old_pwd, new_pwd, re_pwd })
