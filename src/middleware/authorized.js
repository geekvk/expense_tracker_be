export const authorized = (policy, resource) => (req, res, next) => {
    const user = req.user; // Assuming user info is attached to req in authentication middleware
    if(policy(user, resource)) {
        return next();
    } else {
        return res.status(403).json({ 
            status : 403,
            message: 'Forbidden: You do not have access to this resource' });
    }
}
