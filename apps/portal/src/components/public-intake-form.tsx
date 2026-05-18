'use client';

import { useMemo, useState, type FormEvent } from 'react';

import styles from './portal.module.css';
import { createPublicIntakeSubmission } from '../lib/public-api';

type IntakeFormDefinition = {
  key: string;
  title: string;
  description?: string;
  successMessage?: string;
  fields?: Array<{
    key: string;
    label: string;
    type?: string;
    required?: boolean;
  }>;
};

export function PublicIntakeForm(props: {
  locale: string;
  forms: IntakeFormDefinition[];
}) {
  const [formKey, setFormKey] = useState(props.forms[0]?.key ?? '');
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [summary, setSummary] = useState('');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const selectedForm = useMemo(
    () => props.forms.find((form) => form.key === formKey) ?? null,
    [formKey, props.forms],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedForm) {
      return;
    }

    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const payload = Object.fromEntries(
        Object.entries(fieldValues).filter(([, value]) => value.trim().length > 0),
      );
      const result = await createPublicIntakeSubmission({
        localeCode: props.locale,
        formKey: selectedForm.key,
        applicantName,
        applicantEmail,
        applicantPhone,
        organizationName,
        summary,
        payload,
      });
      setSuccess(result.successMessage);
      setSummary('');
      setFieldValues({});
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : '提交失败');
    } finally {
      setSubmitting(false);
    }
  }

  if (props.forms.length === 0) {
    return <p className={styles.emptyState}>当前未配置公开表单。</p>;
  }

  return (
    <form className={styles.intakeForm} onSubmit={handleSubmit}>
      <div className={styles.formSection}>
        <div className={styles.formSectionHead}>
          <span className={styles.eyebrow}>Step 1</span>
          <h3>基础信息</h3>
        </div>
        <div className={styles.intakeGrid}>
          <label className={styles.filterField}>
            <span>表单类型</span>
            <select value={formKey} onChange={(event) => setFormKey(event.target.value)}>
              {props.forms.map((form) => (
                <option key={form.key} value={form.key}>
                  {form.title}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.filterField}>
            <span>联系人</span>
            <input value={applicantName} onChange={(event) => setApplicantName(event.target.value)} />
          </label>
          <label className={styles.filterField}>
            <span>邮箱</span>
            <input value={applicantEmail} onChange={(event) => setApplicantEmail(event.target.value)} />
          </label>
          <label className={styles.filterField}>
            <span>电话</span>
            <input value={applicantPhone} onChange={(event) => setApplicantPhone(event.target.value)} />
          </label>
          <label className={styles.filterField}>
            <span>机构名称</span>
            <input
              value={organizationName}
              onChange={(event) => setOrganizationName(event.target.value)}
            />
          </label>
          <label className={styles.filterField}>
            <span>摘要</span>
            <input value={summary} onChange={(event) => setSummary(event.target.value)} />
          </label>
        </div>
      </div>

      {selectedForm ? (
        <div className={styles.formSection}>
          <div className={styles.formSectionHead}>
            <span className={styles.eyebrow}>Step 2</span>
            <h3>业务补充信息</h3>
          </div>
          <div className={styles.intakeGrid}>
            {selectedForm.fields?.map((field) => (
              <label key={field.key} className={styles.filterField}>
                <span>
                  {field.label}
                  {field.required ? ' *' : ''}
                </span>
                {field.type === 'textarea' ? (
                  <textarea
                    rows={5}
                    value={fieldValues[field.key] ?? ''}
                    onChange={(event) =>
                      setFieldValues((current) => ({
                        ...current,
                        [field.key]: event.target.value,
                      }))
                    }
                  />
                ) : (
                  <input
                    value={fieldValues[field.key] ?? ''}
                    onChange={(event) =>
                      setFieldValues((current) => ({
                        ...current,
                        [field.key]: event.target.value,
                      }))
                    }
                  />
                )}
              </label>
            ))}
          </div>
        </div>
      ) : null}

      <div className={styles.formSection}>
        <div className={styles.formSectionHead}>
          <span className={styles.eyebrow}>Step 3</span>
          <h3>提交确认</h3>
        </div>
        {selectedForm?.description ? <p className={styles.sectionLead}>{selectedForm.description}</p> : null}
        <div className={styles.submissionHint}>
          <strong>用于服务联盟成员入驻和合作单位申请。</strong>
        </div>
      </div>

      {error ? <p className={styles.errorText}>{error}</p> : null}
      {success ? <p className={styles.successText}>{success}</p> : null}
      <div className={styles.submitBar}>
        <button className={styles.primaryAction} type="submit" disabled={submitting}>
          {submitting ? '提交中...' : '提交表单'}
        </button>
      </div>
    </form>
  );
}
