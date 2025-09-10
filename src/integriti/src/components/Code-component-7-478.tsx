import React from 'react';
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik';
import * as Yup from 'yup';

// This will be imported from shell atoms via Module Federation
const PolicyGeneratorForm = ({ atoms }) => {
  const { 
    Card, 
    CardHeader, 
    CardContent, 
    CardTitle,
    Input, 
    Label, 
    Button, 
    Textarea,
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
    Badge
  } = atoms;

  // Validation schema
  const validationSchema = Yup.object({
    title: Yup.string()
      .min(5, 'Title must be at least 5 characters')
      .max(100, 'Title must be less than 100 characters')
      .required('Policy title is required'),
    
    category: Yup.string()
      .required('Policy category is required'),
    
    department: Yup.string()
      .required('Department is required'),
    
    priority: Yup.string()
      .oneOf(['low', 'medium', 'high', 'critical'])
      .required('Priority is required'),
    
    description: Yup.string()
      .min(20, 'Description must be at least 20 characters')
      .max(500, 'Description must be less than 500 characters')
      .required('Policy description is required'),
    
    effectiveDate: Yup.date()
      .min(new Date(), 'Effective date cannot be in the past')
      .required('Effective date is required'),
    
    reviewDate: Yup.date()
      .min(Yup.ref('effectiveDate'), 'Review date must be after effective date')
      .required('Review date is required'),
    
    stakeholders: Yup.array()
      .of(
        Yup.object({
          name: Yup.string().required('Stakeholder name is required'),
          role: Yup.string().required('Stakeholder role is required'),
          email: Yup.string().email('Invalid email').required('Email is required')
        })
      )
      .min(1, 'At least one stakeholder is required'),
    
    objectives: Yup.array()
      .of(Yup.string().min(10, 'Objective must be at least 10 characters'))
      .min(1, 'At least one objective is required'),
    
    compliance: Yup.object({
      framework: Yup.string().required('Compliance framework is required'),
      controls: Yup.array().of(Yup.string()).min(1, 'At least one control is required')
    }),
    
    approval: Yup.object({
      approver: Yup.string().required('Approver is required'),
      approvalDate: Yup.date().required('Approval date is required')
    })
  });

  // Initial values
  const initialValues = {
    title: '',
    category: '',
    department: '',
    priority: '',
    description: '',
    effectiveDate: '',
    reviewDate: '',
    stakeholders: [{ name: '', role: '', email: '' }],
    objectives: [''],
    compliance: {
      framework: '',
      controls: ['']
    },
    approval: {
      approver: '',
      approvalDate: ''
    }
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Policy Form Values:', values);
    
    // Simulate API call
    setTimeout(() => {
      alert('Policy created successfully!');
      setSubmitting(false);
      resetForm();
    }, 1000);
  };

  const priorityColors = {
    low: 'bg-info',
    medium: 'bg-warning',
    high: 'bg-error',
    critical: 'bg-destructive'
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Policy Generator</CardTitle>
          <p className="text-muted-foreground">
            Create comprehensive organizational policies with guided assistance
          </p>
        </CardHeader>
      </Card>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, isSubmitting, setFieldValue }) => (
          <Form className="space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Policy Title *</Label>
                    <Field name="title">
                      {({ field }) => (
                        <Input
                          {...field}
                          id="title"
                          placeholder="Enter policy title"
                          className={errors.title && touched.title ? 'border-error' : ''}
                        />
                      )}
                    </Field>
                    <ErrorMessage name="title" component="div" className="text-error text-sm mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="category">Category *</Label>
                    <Field name="category">
                      {({ field }) => (
                        <Select onValueChange={(value) => setFieldValue('category', value)}>
                          <SelectTrigger className={errors.category && touched.category ? 'border-error' : ''}>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="security">Security</SelectItem>
                            <SelectItem value="privacy">Privacy</SelectItem>
                            <SelectItem value="hr">Human Resources</SelectItem>
                            <SelectItem value="finance">Finance</SelectItem>
                            <SelectItem value="it">Information Technology</SelectItem>
                            <SelectItem value="operations">Operations</SelectItem>
                            <SelectItem value="legal">Legal & Compliance</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </Field>
                    <ErrorMessage name="category" component="div" className="text-error text-sm mt-1" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="department">Department *</Label>
                    <Field name="department">
                      {({ field }) => (
                        <Select onValueChange={(value) => setFieldValue('department', value)}>
                          <SelectTrigger className={errors.department && touched.department ? 'border-error' : ''}>
                            <SelectValue placeholder="Select department" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Departments</SelectItem>
                            <SelectItem value="engineering">Engineering</SelectItem>
                            <SelectItem value="hr">Human Resources</SelectItem>
                            <SelectItem value="finance">Finance</SelectItem>
                            <SelectItem value="marketing">Marketing</SelectItem>
                            <SelectItem value="operations">Operations</SelectItem>
                            <SelectItem value="legal">Legal</SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </Field>
                    <ErrorMessage name="department" component="div" className="text-error text-sm mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="priority">Priority *</Label>
                    <Field name="priority">
                      {({ field }) => (
                        <Select onValueChange={(value) => setFieldValue('priority', value)}>
                          <SelectTrigger className={errors.priority && touched.priority ? 'border-error' : ''}>
                            <SelectValue placeholder="Select priority" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">
                              <div className="flex items-center gap-2">
                                <Badge className="bg-info text-white">Low</Badge>
                                <span>Low Priority</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="medium">
                              <div className="flex items-center gap-2">
                                <Badge className="bg-warning text-white">Medium</Badge>
                                <span>Medium Priority</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="high">
                              <div className="flex items-center gap-2">
                                <Badge className="bg-error text-white">High</Badge>
                                <span>High Priority</span>
                              </div>
                            </SelectItem>
                            <SelectItem value="critical">
                              <div className="flex items-center gap-2">
                                <Badge className="bg-destructive text-white">Critical</Badge>
                                <span>Critical Priority</span>
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      )}
                    </Field>
                    <ErrorMessage name="priority" component="div" className="text-error text-sm mt-1" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Policy Description *</Label>
                  <Field name="description">
                    {({ field }) => (
                      <Textarea
                        {...field}
                        id="description"
                        placeholder="Provide a detailed description of the policy..."
                        rows={4}
                        className={errors.description && touched.description ? 'border-error' : ''}
                      />
                    )}
                  </Field>
                  <ErrorMessage name="description" component="div" className="text-error text-sm mt-1" />
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Timeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="effectiveDate">Effective Date *</Label>
                    <Field name="effectiveDate">
                      {({ field }) => (
                        <Input
                          {...field}
                          type="date"
                          id="effectiveDate"
                          className={errors.effectiveDate && touched.effectiveDate ? 'border-error' : ''}
                        />
                      )}
                    </Field>
                    <ErrorMessage name="effectiveDate" component="div" className="text-error text-sm mt-1" />
                  </div>

                  <div>
                    <Label htmlFor="reviewDate">Review Date *</Label>
                    <Field name="reviewDate">
                      {({ field }) => (
                        <Input
                          {...field}
                          type="date"
                          id="reviewDate"
                          className={errors.reviewDate && touched.reviewDate ? 'border-error' : ''}
                        />
                      )}
                    </Field>
                    <ErrorMessage name="reviewDate" component="div" className="text-error text-sm mt-1" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stakeholders */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Stakeholders</CardTitle>
              </CardHeader>
              <CardContent>
                <FieldArray name="stakeholders">
                  {({ remove, push }) => (
                    <div className="space-y-4">
                      {values.stakeholders.map((stakeholder, index) => (
                        <div key={index} className="p-4 border rounded-lg space-y-3">
                          <div className="flex justify-between items-center">
                            <h4 className="font-medium">Stakeholder {index + 1}</h4>
                            {values.stakeholders.length > 1 && (
                              <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                onClick={() => remove(index)}
                              >
                                Remove
                              </Button>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                              <Label htmlFor={`stakeholders.${index}.name`}>Name *</Label>
                              <Field name={`stakeholders.${index}.name`}>
                                {({ field }) => (
                                  <Input
                                    {...field}
                                    placeholder="Full name"
                                  />
                                )}
                              </Field>
                              <ErrorMessage name={`stakeholders.${index}.name`} component="div" className="text-error text-sm mt-1" />
                            </div>

                            <div>
                              <Label htmlFor={`stakeholders.${index}.role`}>Role *</Label>
                              <Field name={`stakeholders.${index}.role`}>
                                {({ field }) => (
                                  <Input
                                    {...field}
                                    placeholder="Job title/role"
                                  />
                                )}
                              </Field>
                              <ErrorMessage name={`stakeholders.${index}.role`} component="div" className="text-error text-sm mt-1" />
                            </div>

                            <div>
                              <Label htmlFor={`stakeholders.${index}.email`}>Email *</Label>
                              <Field name={`stakeholders.${index}.email`}>
                                {({ field }) => (
                                  <Input
                                    {...field}
                                    type="email"
                                    placeholder="email@company.com"
                                  />
                                )}
                              </Field>
                              <ErrorMessage name={`stakeholders.${index}.email`} component="div" className="text-error text-sm mt-1" />
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => push({ name: '', role: '', email: '' })}
                      >
                        Add Stakeholder
                      </Button>
                    </div>
                  )}
                </FieldArray>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-brand hover:bg-brand-dark"
              >
                {isSubmitting ? 'Creating Policy...' : 'Create Policy'}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                onClick={() => window.history.back()}
              >
                Cancel
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default PolicyGeneratorForm;