//https://www.npmjs.com/package/jsonwebtoken
import JWT from 'jsonwebtoken'
// eslint-disable-next-line indent
/*
function tạo mới 1 token - cần 3 tham số đầu vào
- useInfo: thông tin muốn lưu trong token
- secretSignature: chữ ký bí  mật dùng để mã hóa token
- tokenLife: thời gian sống  của token
*/


const generateToken = async (useInfo, secretSignature, tokenLife) => {
    try {
        // Hàm sign của JWT để tạo token - thuật toán mặc định là HS256
        return JWT.sign(useInfo, secretSignature, { algorithm: 'HS256', expiresIn: tokenLife })
    } catch (error) { throw new Error(error)
}
}
/*
function kiểm tra tính hợp lệ của token
- hợp lệ trả về thông tin token được tạo ra có đúng với chữ ký bí mật secretSignature trong dự án hay không
*/

const verifyToken = async (token, secretSignature) => {
    try {
        // hàm verify của JWT để kiểm tra token
        return JWT.verify(token, secretSignature)
    } catch (error) { throw new Error(error)
}
}

export const ACCESS_TOKEN_SECRET_SIGNATURE = 'KBgJwUETt4HeVD05WaXXI9V3JnwCVP'
export const REFRESH_TOKEN_SECRET_SIGNATURE = 'fcCjhnpeopVn2Hg1jG75MUi62051yL'
export const jwtProvider = {
  generateToken,
    verifyToken
}