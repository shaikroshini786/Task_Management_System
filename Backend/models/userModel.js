const db = require("../config/db");

const getAllUsers = (callback) => {
    db.query("SELECT id, full_name, email, mobile, role, created_at FROM users", callback);
};

const getUserById = (userId, callback) => {

    const sql = "SELECT * FROM users WHERE id = ?";

    db.query(sql, [userId], callback);

};

 const createUser = (userData, callback) => {

    const { full_name, email, mobile, role, password } = userData;

    const sql =
        "INSERT INTO users(full_name,email,mobile,role,password) VALUES(?,?,?,?,?)";

    db.query(
        sql,
        [full_name, email, mobile, role, password],
        callback
    );

};

 const updateUser = (userId, userData, callback) => {

    const { full_name, email, mobile, role } = userData;

    const sql =
        "UPDATE users SET full_name=?, email=?, mobile=?, role=? WHERE id=?";

    db.query(
        sql,
        [full_name, email, mobile, role, userId],
        callback
    );

};

const deleteUser = (userId, callback) => {

    const sql = "DELETE FROM users WHERE id = ?";

    db.query(sql, [userId], callback);

};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};