// Author: TrungQuanDev: https://youtube.com/@trungquandev
import { StatusCodes } from 'http-status-codes'

const access = async (req, res) => {
  try {
    // vì req.jwtDecoded là do middleware authMiddleware.isAuthorized gán vào
    // nên chắc chắn nó phải có giá trị
    // console.log('req.jwtDecoded in dashboardController: ', req.jwtDecoded)
    const userInfo = {
      email: req.jwtDecoded.email,
      id : req.jwtDecoded.id,
      role : req.jwtDecoded.role
    }

    res.status(StatusCodes.OK).json(userInfo)
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(error)
  }
}

export const dashboardController = {
  access
}
