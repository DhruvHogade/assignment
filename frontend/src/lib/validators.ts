export interface ValidationError {
    field: string;
    message: string;
}

export function validateEmail(email: string): string | null {
    if (!email) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email';
    return null;
}

export function validatePassword(password: string): string | null {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    return null;
}

export function validateName(name: string): string | null {
    if (!name) return 'Name is required';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    if (name.length > 50) return 'Name cannot exceed 50 characters';
    return null;
}

export function validateTaskTitle(title: string): string | null {
    if (!title) return 'Title is required';
    if (title.trim().length < 1) return 'Title cannot be empty';
    if (title.length > 100) return 'Title cannot exceed 100 characters';
    return null;
}

export function validateTaskDescription(description: string): string | null {
    if (description && description.length > 500) return 'Description cannot exceed 500 characters';
    return null;
}

interface LoginFormData {
    email: string;
    password: string;
}

interface SignupFormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

interface TaskFormData {
    title: string;
    description?: string;
}

export function validateLoginForm(data: LoginFormData): ValidationError[] {
    const errors: ValidationError[] = [];

    const emailError = validateEmail(data.email);
    if (emailError) errors.push({ field: 'email', message: emailError });

    const passwordError = validatePassword(data.password);
    if (passwordError) errors.push({ field: 'password', message: passwordError });

    return errors;
}

export function validateSignupForm(data: SignupFormData): ValidationError[] {
    const errors: ValidationError[] = [];

    const nameError = validateName(data.name);
    if (nameError) errors.push({ field: 'name', message: nameError });

    const emailError = validateEmail(data.email);
    if (emailError) errors.push({ field: 'email', message: emailError });

    const passwordError = validatePassword(data.password);
    if (passwordError) errors.push({ field: 'password', message: passwordError });

    if (data.password !== data.confirmPassword) {
        errors.push({ field: 'confirmPassword', message: 'Passwords do not match' });
    }

    return errors;
}

export function validateTaskForm(data: TaskFormData): ValidationError[] {
    const errors: ValidationError[] = [];

    const titleError = validateTaskTitle(data.title);
    if (titleError) errors.push({ field: 'title', message: titleError });

    if (data.description) {
        const descError = validateTaskDescription(data.description);
        if (descError) errors.push({ field: 'description', message: descError });
    }

    return errors;
}
