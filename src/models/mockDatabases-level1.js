
// level 1 :Đơn giản nhất và cũng là phổ biến nhất, đó là một user chỉ được gắn với 1 role duy nhất rồi dùng role đó để viết middleware rbac.
export const MOCK_ROLE_LEVEL_1 = {
  ADMIN: 'admin',
  MODERATOR:'moderator',
  CLIENT: 'client'
}
export const MOCK_USER_LEVEL_1 = {
   ID: 'vectordev-sample-id-12345678',
    EMAIL: 'vectordev@gmail.com',
    PASSWORD: 'vector8989@',
    ROLE: MOCK_ROLE_LEVEL_1.MODERATOR // role name phai la unique và ăn theo đúng name với role trong db như trên
}