const checkRole = (rolesPermitidos) => {
    return (req, res, next) => {
        // Si pasamos un solo rol como string, lo convertimos a array para que .includes funcione
        const roles = Array.isArray(rolesPermitidos) ? rolesPermitidos : [rolesPermitidos];

        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: 'Access denied: No tienes el rol necesario para esta acción' 
            });
        }
        next();
    };
};

// EXPORTACIÓN DIRECTA (Sin llaves)
module.exports = checkRole;