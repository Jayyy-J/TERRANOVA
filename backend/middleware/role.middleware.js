exports.esAdmin = (req, res, next) => {
    if (req.usuario && req.usuario.rol === 'administrador') {
        return next();
    }
    return res.status(403).json({ msg: 'Acceso denegado. Se requiere rol de administrador.' });
};

// Middleware más genérico si se necesitaran más roles en el futuro
exports.tieneRol = (...roles) => {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(401).json({ msg: 'Se requiere autenticación para esta acción.' });
        }
        if (!roles.includes(req.usuario.rol)) {
            return res.status(403).json({
                msg: `Acceso denegado. Se requiere uno de los siguientes roles: ${roles.join(', ')}`
            });
        }
        next();
    };
};
