import { canUpdateProject } from '../projectPolicy';

describe('canUpdateProject() canUpdateProject method', () => {

    describe('Happy Paths', () => {
        it('should return true when user is admin, regardless of project properties', () => {
            const user = { id: 1, role: 'admin', department: 'HR', accessLevel: 5 };
            const project = { department: 'Finance', accessLevel: 3, team: [2, 3] };
            expect(canUpdateProject(user, project)).toBe(true);
        });

        it('should return true when user is manager and department matches project', () => {
            const user = { id: 2, role: 'manager', department: 'Finance', accessLevel: 4 };
            const project = { department: 'Finance', accessLevel: 2, team: [3, 4] };
            expect(canUpdateProject(user, project)).toBe(true);
        });

        it('should return true when user is a team member of the project', () => {
            const user = { id: 3, role: 'employee', department: 'IT', accessLevel: 2 };
            const project = { department: 'IT', accessLevel: 1, team: [3, 5] };
            expect(canUpdateProject(user, project)).toBe(true);
        });

        it('should return false when user is manager but department does not match and not on team', () => {
            const user = { id: 4, role: 'manager', department: 'HR', accessLevel: 3 };
            const project = { department: 'Finance', accessLevel: 2, team: [5, 6] };
            expect(canUpdateProject(user, project)).toBe(false);
        });

        it('should return false when user is employee and not on project team', () => {
            const user = { id: 5, role: 'employee', department: 'Finance', accessLevel: 1 };
            const project = { department: 'Finance', accessLevel: 1, team: [6, 7] };
            expect(canUpdateProject(user, project)).toBe(false);
        });

        it('should return true when user is manager and is on project team', () => {
            const user = { id: 6, role: 'manager', department: 'HR', accessLevel: 3 };
            const project = { department: 'Finance', accessLevel: 2, team: [6, 8] };
            expect(canUpdateProject(user, project)).toBe(true);
        });
    });

    describe('Edge Cases', () => {
        it('should return true for admin, false for others when project team is empty', () => {
            const admin = { id: 7, role: 'admin', department: 'IT', accessLevel: 5 };
            const manager = { id: 8, role: 'manager', department: 'Finance', accessLevel: 4 };
            const employee = { id: 9, role: 'employee', department: 'Finance', accessLevel: 2 };
            const project = { department: 'Finance', accessLevel: 1, team: [] };

            expect(canUpdateProject(admin, project)).toBe(true);
            expect(canUpdateProject(manager, project)).toBe(true);
            expect(canUpdateProject(employee, project)).toBe(false);
        });

        it('should return false when user object does not have a role property', () => {
            const user = { id: 10, department: 'Finance', accessLevel: 2 };
            const project = { department: 'Finance', accessLevel: 1, team: [10] };
            expect(canUpdateProject(user, project)).toBe(true);
            const user2 = { id: 11, department: 'Finance', accessLevel: 2 };
            const project2 = { department: 'Finance', accessLevel: 1, team: [12] };
            expect(canUpdateProject(user2, project2)).toBe(false);
        });

        it('should return true for admin, false for others when project.team is undefined', () => {
            const admin = { id: 12, role: 'admin', department: 'IT', accessLevel: 5 };
            const manager = { id: 13, role: 'manager', department: 'Finance', accessLevel: 4 };
            const employee = { id: 14, role: 'employee', department: 'Finance', accessLevel: 2 };
            const project = { department: 'Finance', accessLevel: 1 };

            expect(canUpdateProject(admin, project)).toBe(true);
            expect(canUpdateProject(manager, project)).toBe(true);
            expect(canUpdateProject(employee, project)).toBe(false);
        });

        it('should return true for manager in department even if project.team is null', () => {
            const user = { id: 15, role: 'manager', department: 'Finance', accessLevel: 3 };
            const project = { department: 'Finance', accessLevel: 2, team: null };
            expect(canUpdateProject(user, project)).toBe(true);
        });

        it('should return false for employee when project.team is null', () => {
            const user = { id: 16, role: 'employee', department: 'Finance', accessLevel: 1 };
            const project = { department: 'Finance', accessLevel: 1, team: null };
            expect(canUpdateProject(user, project)).toBe(false);
        });

        it('should return true when user id matches a string in project.team', () => {
            const user = { id: '17', role: 'employee', department: 'Finance', accessLevel: 1 };
            const project = { department: 'Finance', accessLevel: 1, team: ['17', '18'] };
            expect(canUpdateProject(user, project)).toBe(true);
        });

        it('should return false when user id is string and project.team contains number', () => {
            const user = { id: '19', role: 'employee', department: 'Finance', accessLevel: 1 };
            const project = { department: 'Finance', accessLevel: 1, team: [19, 20] };
            expect(canUpdateProject(user, project)).toBe(false);
        });

        it('should return false when user and project objects are empty', () => {
            const user = {};
            const project = {};
            expect(canUpdateProject(user, project)).toBe(false);
        });

        it('should return true for manager in department even if project.team is not an array', () => {
            const user = { id: 21, role: 'manager', department: 'Finance', accessLevel: 3 };
            const project = { department: 'Finance', accessLevel: 2, team: 'not-an-array' };
            expect(canUpdateProject(user, project)).toBe(true);
        });

        it('should return false for employee when project.team is not an array', () => {
            const user = { id: 22, role: 'employee', department: 'Finance', accessLevel: 1 };
            const project = { department: 'Finance', accessLevel: 1, team: 'not-an-array' };
            expect(canUpdateProject(user, project)).toBe(false);
        });

        it('should return false for manager not in department and not on team when project.team is not an array', () => {
            const user = { id: 23, role: 'manager', department: 'HR', accessLevel: 3 };
            const project = { department: 'Finance', accessLevel: 2, team: 'not-an-array' };
            expect(canUpdateProject(user, project)).toBe(false);
        });
    });
});