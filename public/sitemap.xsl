<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>梯子Pro (tizipro.top) XML 站点地图</title>
        <style>
          body { font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif; background: #f8fafc; color: #0f172a; margin: 0; padding: 32px 16px; line-height: 1.6; }
          .wrap { max-width: 1080px; margin: 0 auto; }
          .head { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 24px 28px; margin-bottom: 20px; }
          .badge { display: inline-block; background: #dbeafe; color: #1e40af; font-size: 12px; font-weight: 700; padding: 3px 10px; border-radius: 6px; margin-bottom: 10px; }
          h1 { margin: 0 0 8px; font-size: 24px; font-weight: 800; }
          p { margin: 0; color: #475569; font-size: 14px; }
          .card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; }
          table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
          th, td { padding: 11px 16px; text-align: left; border-bottom: 1px solid #e2e8f0; }
          th { background: #f1f5f9; font-weight: 700; color: #0f172a; }
          tr:hover td { background: #f8fafc; }
          a { color: #1d4ed8; text-decoration: none; word-break: break-all; }
          a:hover { text-decoration: underline; }
          .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12.5px; color: #475569; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="head">
            <span class="badge">TiziPro · XML Sitemap</span>
            <h1>梯子Pro（tizipro.top）站点地图</h1>
            <p>
              本文件为标准 XML Sitemap，供 Google、Bing 等搜索引擎抓取使用。
              <xsl:if test="count(sitemap:urlset/sitemap:url) &gt; 0">
                当前共收录 <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> 个规范 HTTPS 页面。
              </xsl:if>
              <xsl:if test="count(sitemap:sitemapindex/sitemap:sitemap) &gt; 0">
                当前共包含 <strong><xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)"/></strong> 个子站点地图索引。
              </xsl:if>
              · <a href="https://tizipro.top/">返回梯子Pro 首页</a>
            </p>
          </div>

          <div class="card">
            <xsl:if test="count(sitemap:sitemapindex/sitemap:sitemap) &gt; 0">
              <table>
                <thead>
                  <tr>
                    <th>子站点地图 URL</th>
                    <th>最后更新</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                    <tr>
                      <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                      <td class="mono"><xsl:value-of select="sitemap:lastmod"/></td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </xsl:if>

            <xsl:if test="count(sitemap:urlset/sitemap:url) &gt; 0">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>规范页面 URL</th>
                    <th>更新频率</th>
                    <th>权重</th>
                    <th>最后更新</th>
                  </tr>
                </thead>
                <tbody>
                  <xsl:for-each select="sitemap:urlset/sitemap:url">
                    <tr>
                      <td class="mono"><xsl:value-of select="position()"/></td>
                      <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                      <td class="mono"><xsl:value-of select="sitemap:changefreq"/></td>
                      <td class="mono"><xsl:value-of select="sitemap:priority"/></td>
                      <td class="mono"><xsl:value-of select="sitemap:lastmod"/></td>
                    </tr>
                  </xsl:for-each>
                </tbody>
              </table>
            </xsl:if>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
