import { PortalShell } from '../../../components/portal';
import { PublicIntakeForm } from '../../../components/public-intake-form';
import { getPublicBootstrap } from '../../../lib/public-api';
import styles from '../../../components/portal.module.css';

const APPLY_HERO_IMAGE = '/media/haikou-xiuying-port.jpg';

export default async function ApplyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const bootstrap = await getPublicBootstrap(locale);
  const forms = Array.isArray(bootstrap.site.intakeForms.forms)
    ? bootstrap.site.intakeForms.forms
    : [];

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <section className={styles.listPage}>
        <div className={styles.listPageInner}>
          <div className={styles.serviceHero}>
            <div className={styles.listPageHead}>
              <span className={styles.eyebrow}>Public Intake</span>
              <h1>提交需求</h1>
              <p className={styles.sectionLead}>
                统一承接联盟入驻、服务申请、案例征集和合作线索，形成门户公开受理入口。
              </p>
              <div
                className={styles.channelHeroVisual}
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(16, 35, 63, 0.12), rgba(16, 35, 63, 0.42)), url(${APPLY_HERO_IMAGE})`,
                }}
              >
                <span className={styles.heroCaption}>公开受理与协同分发入口</span>
              </div>
            </div>
            <div className={styles.heroInfoStack}>
              <div className={styles.summaryBlock}>
                <strong>受理范围</strong>
                <p>企业服务需求、园区合作意向、商机项目线索、案例征集与联盟入驻申请。</p>
              </div>
              <div className={styles.summaryBlock}>
                <strong>处理方式</strong>
                <p>提交后进入后台线索池，按类型流转到运营、服务联盟或政企协同团队。</p>
              </div>
            </div>
          </div>
          <div className={styles.supportGrid}>
            <div className={styles.sectionPanel}>
              <div className={styles.sectionHeader}>
                <div>
                  <span className={styles.eyebrow}>Intake Form</span>
                  <h2>在线提交</h2>
                </div>
              </div>
              <PublicIntakeForm locale={bootstrap.resolvedLocale} forms={forms} />
            </div>
            <div className={styles.summaryBlock}>
              <strong>提交前建议</strong>
              <div className={styles.linkStack}>
                <span className={styles.inlineLinkCard}>明确诉求：政策咨询、办事代办、市场合作或风险支持</span>
                <span className={styles.inlineLinkCard}>补齐关键信息：联系人、机构名称、背景摘要与期望结果</span>
                <span className={styles.inlineLinkCard}>如已有相关政策或项目名称，直接写入摘要，便于后台快速分流</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PortalShell>
  );
}
