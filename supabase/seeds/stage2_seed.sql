insert into users (id,email,full_name) values
('00000000-0000-0000-0000-000000000001','founder@usa-beauty.ai','USA Founder'),
('00000000-0000-0000-0000-000000000002','ceo@jp-saas.ai','Japan CEO'),
('00000000-0000-0000-0000-000000000003','ops@vn-fnb.ai','Vietnam Operator');

insert into projects (id,user_id,title,target_country,industry,is_paid) values
('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001','USA Beauty Entry','USA','Beauty',false),
('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000002','Japan B2B SaaS Expansion','Japan','B2B SaaS',true),
('10000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-000000000003','Vietnam F&B Launch','Vietnam','F&B',false);

insert into network_entities (id,name,country,category,source_url,data_generated_at,verification_status,reliability_score,is_real_case) values
('30000000-0000-0000-0000-000000000001','US Beauty Retail Alliance','USA','Distributor','https://example.org/us-beauty',now(),'pending',0.74,true),
('30000000-0000-0000-0000-000000000002','Tokyo SaaS Channel Partners','Japan','Channel Partner','https://example.org/jp-saas',now(),'verified',0.89,true),
('30000000-0000-0000-0000-000000000003','VN F&B Supply Hub','Vietnam','Supply Network','https://example.org/vn-fnb',now(),'pending',0.77,false);

insert into failure_patterns (id,title,industry,country,pattern_text,is_real_case,confidence_score,rationale,assumptions_json,limitations_json,sources_json) values
('40000000-0000-0000-0000-000000000001','Premium mispricing at launch','Beauty','USA','Price tier mismatch with channel trust signals.',true,0.81,'Observed in multi-channel launches','["No influencer trust"]','["Region-limited sample"]','["https://example.org/source1"]'::jsonb),
('40000000-0000-0000-0000-000000000002','Localization gap in enterprise onboarding','B2B SaaS','Japan','Direct translation without procurement workflow adaptation.',true,0.86,'High enterprise churn linkage','["Mid-market focus"]','["No regulated sectors"]','["https://example.org/source2"]'::jsonb),
('40000000-0000-0000-0000-000000000003','Cold-chain planning miss','F&B','Vietnam','Distribution spoilage due to seasonal logistics variance.',false,0.69,'Modeled scenario from partner interviews','["Tier-1 cities"]','["No rural sample"]','["https://example.org/source3"]'::jsonb);

insert into local_insights (id,country,industry,insight_text,is_real_case,confidence_score,rationale_json,assumptions_json,limitations_json,source_url) values
('50000000-0000-0000-0000-000000000001','USA','Beauty','Subscription bundles outperform one-off premium SKUs in first 60 days.',true,0.78,'{"reason":"trial-to-repeat path"}'::jsonb,'["Gen Z focus"]'::jsonb,'["coastal city skew"]'::jsonb,'https://example.org/local1'),
('50000000-0000-0000-0000-000000000002','Japan','B2B SaaS','Risk-averse buyers require local reference architecture before paid pilot.',true,0.84,'{"reason":"enterprise gatekeeping"}'::jsonb,'["SME + mid-enterprise"]'::jsonb,'["limited heavy industry"]'::jsonb,'https://example.org/local2'),
('50000000-0000-0000-0000-000000000003','Vietnam','F&B','Co-branding with trusted local chains accelerates early trust transfer.',false,0.73,'{"reason":"borrowed trust"}'::jsonb,'["urban rollout"]'::jsonb,'["seasonality not normalized"]'::jsonb,'https://example.org/local3');
