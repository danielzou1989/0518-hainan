'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

import { loginEnterprise, persistEnterpriseSessionToken, registerEnterprise } from '../../lib/api';
import styles from './page.module.css';

type Mode = 'login' | 'register';

function BrandIcon() {
  return (
    <span className={styles.logoMark} aria-hidden="true">
      <svg viewBox="0 0 48 48" focusable="false">
        <path d="M10 34c7.5-1.5 13-7.4 14.3-15.1C26 9.7 31.8 5.1 39 4.5c-2.1 6.4-6.2 11.8-12 15.6" />
        <path d="M8 34h31" />
        <path d="M15 28c5.5.5 10.4 2.5 14.5 6" />
        <path d="M12 39c7-2.7 15.6-2.7 25.8 0" />
        <path d="M31 12l4 4-4 4" />
      </svg>
    </span>
  );
}

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionMessage, setSessionMessage] = useState<string | null>(null);

  const title = useMemo(() => (mode === 'login' ? '企业登录' : '企业注册'), [mode]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setSessionMessage(null);

    try {
      const result =
        mode === 'login'
          ? await loginEnterprise(email, password)
          : await registerEnterprise({
              email,
              password,
              displayName,
              organizationName,
              phone,
            });

      persistEnterpriseSessionToken(result.token);
      setSessionMessage('登录成功，企业中心已经可访问。');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : '企业认证失败。');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <div className={styles.chromeInner}>
          <span>指导单位：海南省商务厅</span>
          <span>建设单位：三亚中央商务区管理局</span>
        </div>
      </header>
      <header className={styles.siteHeader}>
        <div className={styles.chromeInner}>
          <Link href="/" className={styles.brand}>
            <BrandIcon />
            <span>
              <strong>综合服务平台</strong>
              <small>海南自贸港企业出海</small>
            </span>
          </Link>
          <nav className={styles.headerNav} aria-label="企业登录快捷导航">
            <Link href="/">首页</Link>
            <Link href="/zh-CN/apply">提交需求</Link>
            <Link href="/zh-CN/search">全站检索</Link>
          </nav>
        </div>
      </header>
      <main className={styles.shell}>
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Enterprise Access</p>
            <h1>{title}</h1>
            <p className={styles.hint}>
              企业登录入口承接收藏、需求跟进、资料维护和后续协同。登录后直接进入你的出海服务工作台。
            </p>
            <div className={styles.infoGrid}>
              <div className={styles.infoCard}>
                <strong>登录后可用</strong>
                <p>查看企业资料、收藏内容、提交记录与后续服务跟进。</p>
              </div>
              <div className={styles.infoCard}>
                <strong>适用对象</strong>
                <p>入驻企业、合作园区、专业服务机构和有明确出海需求的主体。</p>
              </div>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.tabs}>
              <button
                type="button"
                className={`${styles.tabButton} ${mode === 'login' ? styles.activeTab : ''}`}
                onClick={() => setMode('login')}
              >
                登录
              </button>
              <button
                type="button"
                className={`${styles.tabButton} ${mode === 'register' ? styles.activeTab : ''}`}
                onClick={() => setMode('register')}
              >
                注册
              </button>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              {mode === 'register' ? (
                <>
                  <div className={styles.field}>
                    <label htmlFor="displayName">联系人姓名</label>
                    <input
                      id="displayName"
                      value={displayName}
                      onChange={(event) => setDisplayName(event.target.value)}
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="organizationName">企业名称</label>
                    <input
                      id="organizationName"
                      value={organizationName}
                      onChange={(event) => setOrganizationName(event.target.value)}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="phone">联系电话</label>
                    <input
                      id="phone"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                    />
                  </div>
                </>
              ) : null}

              <div className={styles.field}>
                <label htmlFor="email">邮箱</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="password">密码</label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </div>

              {error ? <p className={styles.errorText}>{error}</p> : null}
              {sessionMessage ? <p className={styles.sessionInfo}>{sessionMessage}</p> : null}

              <div className={styles.actions}>
                <button className={styles.primaryButton} disabled={loading} type="submit">
                  {loading ? '处理中...' : mode === 'login' ? '登录' : '注册并进入'}
                </button>
                <Link href="/enterprise" className={styles.secondaryButton}>
                  去企业中心
                </Link>
                <Link href="/" className={styles.ghostLink}>
                  返回门户首页
                </Link>
              </div>
            </form>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.chromeInner}>
          <span>海南自贸港企业出海综合服务平台</span>
          <span>企业账号用于资料维护、收藏记录和服务需求跟进</span>
        </div>
      </footer>
    </div>
  );
}
