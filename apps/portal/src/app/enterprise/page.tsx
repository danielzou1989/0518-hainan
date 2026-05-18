'use client';

import Link from 'next/link';
import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';

import {
  clearEnterpriseSessionToken,
  getEnterpriseBookmarks,
  getEnterpriseProfile,
  getEnterpriseSessionServerSnapshot,
  getEnterpriseSessionSnapshot,
  getEnterpriseSubmissions,
  subscribeEnterpriseSession,
  updateEnterpriseProfile,
  type EnterpriseProfile,
} from '../../lib/api';
import styles from './page.module.css';

type BookmarkItem = Awaited<ReturnType<typeof getEnterpriseBookmarks>>;
type SubmissionItem = Awaited<ReturnType<typeof getEnterpriseSubmissions>>;
const DEFAULT_PORTAL_LOCALE = 'zh-CN';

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

function getProfileCompletion(profile: EnterpriseProfile | null) {
  if (!profile) {
    return 0;
  }

  const checks = [
    profile.displayName?.trim().length > 0,
    profile.organizationName?.trim().length ? true : false,
    profile.phone?.trim().length ? true : false,
    profile.email?.trim().length > 0,
  ];

  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

function getSubmissionStatusLabel(status: string) {
  switch (status) {
    case 'submitted':
      return '已提交';
    case 'in_review':
      return '处理中';
    case 'completed':
      return '已完成';
    case 'rejected':
      return '已驳回';
    default:
      return status;
  }
}

function getProfileStatusLabel(status: string) {
  switch (status) {
    case 'active':
      return '可继续使用';
    case 'pending_review':
      return '待审核';
    case 'disabled':
      return '已停用';
    default:
      return status;
  }
}

function formatDateTime(value: string) {
  return new Date(value).toLocaleString();
}

function EnterpriseFrame(props: { children: ReactNode }) {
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
          <nav className={styles.headerNav} aria-label="企业中心快捷导航">
            <Link href="/">首页</Link>
            <Link href={`/${DEFAULT_PORTAL_LOCALE}/apply`}>提交需求</Link>
            <Link href={`/${DEFAULT_PORTAL_LOCALE}/search`}>全站检索</Link>
          </nav>
        </div>
      </header>
      <main className={styles.main}>{props.children}</main>
      <footer className={styles.footer}>
        <div className={styles.chromeInner}>
          <span>海南自贸港企业出海综合服务平台</span>
          <span>企业中心用于资料维护、服务进度跟进和收藏内容管理</span>
        </div>
      </footer>
    </div>
  );
}

export default function EnterprisePage() {
  const token = useSyncExternalStore(
    subscribeEnterpriseSession,
    getEnterpriseSessionSnapshot,
    getEnterpriseSessionServerSnapshot,
  );
  const [profile, setProfile] = useState<EnterpriseProfile | null>(null);
  const [bookmarks, setBookmarks] = useState<BookmarkItem>([]);
  const [submissions, setSubmissions] = useState<SubmissionItem>([]);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [phone, setPhone] = useState('');
  const loading = Boolean(token) && !profile && !error;
  const profileCompletion = getProfileCompletion(profile);
  const latestSubmission = submissions[0] ?? null;
  const nextAction =
    profileCompletion < 100
      ? '先补齐企业资料，方便后续受理联系。'
      : latestSubmission
        ? `最近一条记录状态：${getSubmissionStatusLabel(latestSubmission.status)}。`
        : '还没有提交记录，建议直接从需求受理入口发起。';

  useEffect(() => {
    if (!token) {
      return;
    }

    void (async () => {
      try {
        const [profileData, bookmarkData, submissionData] = await Promise.all([
          getEnterpriseProfile(token),
          getEnterpriseBookmarks(token),
          getEnterpriseSubmissions(token),
        ]);

        setProfile(profileData);
        setBookmarks(bookmarkData);
        setSubmissions(submissionData);
        setDisplayName(profileData.displayName);
        setOrganizationName(profileData.organizationName ?? '');
        setPhone(profileData.phone ?? '');
      } catch (fetchError) {
        setError(fetchError instanceof Error ? fetchError.message : '企业中心加载失败。');
      }
    })();
  }, [token]);

  async function handleSaveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) {
      return;
    }

    setError(null);
    setSuccess(null);

    try {
      const updated = await updateEnterpriseProfile(token, {
        displayName,
        organizationName,
        phone,
      });
      setProfile(updated);
      setSuccess('企业资料已更新。');
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : '企业资料更新失败。');
    }
  }

  function handleLogout() {
    clearEnterpriseSessionToken();
    setProfile(null);
    setBookmarks([]);
    setSubmissions([]);
    setError(null);
    setSuccess(null);
  }

  if (loading) {
    return (
      <EnterpriseFrame>
        <div className={styles.wrap}>
          <div className={styles.card}>加载企业中心...</div>
        </div>
      </EnterpriseFrame>
    );
  }

  if (!token || !profile) {
    return (
      <EnterpriseFrame>
        <div className={styles.wrap}>
          <section className={`${styles.card} ${styles.emptyHeroCard}`}>
            <p className={styles.eyebrow}>Enterprise Center</p>
            <h1>企业中心尚未登录</h1>
            <p className={styles.muted}>先完成企业注册或登录，系统才会加载资料、收藏和提交记录。</p>
            <div className={styles.actions}>
              <Link href="/login" className={styles.primaryButton}>
                去登录
              </Link>
              <Link href="/" className={styles.secondaryButton}>
                返回首页
              </Link>
            </div>
          </section>
        </div>
      </EnterpriseFrame>
    );
  }

  return (
    <EnterpriseFrame>
      <div className={styles.wrap}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Enterprise Center</p>
            <h1>{profile.displayName}</h1>
            <p className={styles.muted}>
              {profile.organizationName || '未填写企业名称'} · {profile.email}
            </p>
            <div className={styles.metrics}>
              <div className={styles.metricCard}>
                <strong>{bookmarks.length}</strong>
                <span>收藏内容</span>
              </div>
              <div className={styles.metricCard}>
                <strong>{submissions.length}</strong>
                <span>提交记录</span>
              </div>
              <div className={styles.metricCard}>
                <strong>{profileCompletion}%</strong>
                <span>资料完整度</span>
              </div>
            </div>
            <div className={styles.dashboardHighlights}>
              <div className={styles.highlightCard}>
                <span className={styles.highlightLabel}>当前账户状态</span>
                <strong>{getProfileStatusLabel(profile.status)}</strong>
                <p>{nextAction}</p>
              </div>
              <div className={styles.highlightCard}>
                <span className={styles.highlightLabel}>最近提交</span>
                <strong>
                  {latestSubmission
                    ? getSubmissionStatusLabel(latestSubmission.status)
                    : '暂无记录'}
                </strong>
                <p>
                  {latestSubmission
                    ? `${latestSubmission.summary} · ${formatDateTime(latestSubmission.createdAt)}`
                    : '建议从首页或申请页发起首条需求。'}
                </p>
              </div>
            </div>
            <div className={styles.quickActionGrid}>
              <a href="#profile" className={styles.quickActionCard}>
                <strong>完善资料</strong>
                <span>补齐联系人、企业名称和联系电话</span>
              </a>
              <a href="#submissions" className={styles.quickActionCard}>
                <strong>查看提交记录</strong>
                <span>追踪最新受理状态和处理节奏</span>
              </a>
              <Link href={`/${DEFAULT_PORTAL_LOCALE}/apply`} className={styles.quickActionCard}>
                <strong>发起新需求</strong>
                <span>直接进入受理表单，提交服务诉求</span>
              </Link>
              <Link
                href={`/${DEFAULT_PORTAL_LOCALE}/professional-services`}
                className={styles.quickActionCard}
              >
                <strong>查看专业服务</strong>
                <span>从服务机构和联盟成员里继续找协同对象</span>
              </Link>
            </div>
            <div className={styles.workspaceNav}>
              <a href="#profile" className={styles.workspaceLink}>
                资料维护
              </a>
              <a href="#bookmarks" className={styles.workspaceLink}>
                收藏记录
              </a>
              <a href="#submissions" className={styles.workspaceLink}>
                提交记录
              </a>
            </div>
          </div>
          <div className={styles.heroActions}>
            <Link href="/" className={styles.secondaryButton}>
              返回首页
            </Link>
            <button className={styles.primaryButton} onClick={handleLogout} type="button">
              退出
            </button>
          </div>
        </section>

        <div className={styles.grid}>
          <div className={styles.column}>
            <section className={styles.card} id="profile">
              <div className={styles.sectionHeading}>
                <div>
                  <h2>企业资料</h2>
                  <p className={styles.muted}>优先补齐可直接影响受理效率的字段。</p>
                </div>
                <span className={styles.statusPill}>{profileCompletion}% 已完成</span>
              </div>
              <form onSubmit={handleSaveProfile}>
                <div className={styles.fieldGrid}>
                  <div className={styles.field}>
                    <label htmlFor="displayName">联系人姓名</label>
                    <input
                      id="displayName"
                      value={displayName}
                      onChange={(event) => setDisplayName(event.target.value)}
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
                  <div className={styles.field}>
                    <label htmlFor="email">登录邮箱</label>
                    <input id="email" value={profile.email} readOnly />
                  </div>
                </div>
                <div className={styles.actions}>
                  <button className={styles.primaryButton} type="submit">
                    保存资料
                  </button>
                </div>
              </form>
              {error ? <p className={styles.errorText}>{error}</p> : null}
              {success ? <p className={styles.muted}>{success}</p> : null}
            </section>
          </div>

          <div className={styles.column}>
            <section className={styles.card} id="bookmarks">
              <div className={styles.sectionHeading}>
                <div>
                  <h2>收藏记录</h2>
                  <p className={styles.muted}>把关注内容收成工作清单，而不是只做静态留存。</p>
                </div>
                <span className={styles.statusPill}>{bookmarks.length} 条</span>
              </div>
              {bookmarks.length === 0 ? (
                <p className={styles.emptyState}>当前还没有收藏内容。</p>
              ) : (
                <ul className={styles.list}>
                  {bookmarks.map((bookmark) => (
                    <li className={styles.listItem} key={bookmark.id}>
                      <div className={styles.listItemHead}>
                        <strong>{bookmark.title}</strong>
                        <span className={styles.statusPill}>{bookmark.targetType}</span>
                      </div>
                      <span className={styles.muted}>
                        收藏于 {formatDateTime(bookmark.createdAt)}
                      </span>
                      <Link href={bookmark.path} className={styles.inlineLink}>
                        进入原内容
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className={styles.card} id="submissions">
              <div className={styles.sectionHeading}>
                <div>
                  <h2>提交记录</h2>
                  <p className={styles.muted}>这里看状态，不需要反复问进度。</p>
                </div>
                <span className={styles.statusPill}>{submissions.length} 条</span>
              </div>
              {submissions.length === 0 ? (
                <p className={styles.emptyState}>当前还没有提交记录。</p>
              ) : (
                <ul className={styles.list}>
                  {submissions.map((submission) => (
                    <li className={styles.listItem} key={submission.id}>
                      <div className={styles.listItemHead}>
                        <strong>{submission.summary}</strong>
                        <span className={styles.statusPill}>
                          {getSubmissionStatusLabel(submission.status)}
                        </span>
                      </div>
                      <span className={styles.muted}>
                        {submission.submissionType} · {formatDateTime(submission.createdAt)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </div>
    </EnterpriseFrame>
  );
}
