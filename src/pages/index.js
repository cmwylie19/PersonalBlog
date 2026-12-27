import React, { useState } from "react"
import { Link, graphql } from "gatsby"
import Bio from "../components/bio"
import Layout from "../components/layout"
import SEO from "../components/seo"
import { rhythm } from "../utils/typography"

const BlogIndex = ({ data, location, ...props }) => {
  const [darkText, setDarkText] = useState(true)
  const siteTitle = data.site.siteMetadata.title
  const posts = data.allMarkdownRemark.edges

  React.useEffect(() => {
    try {
      setDarkText(window.localStorage.getItem("theme") !== "dark")
    } catch {
      // Keep the default when browser storage is disabled.
    }
  }, [])

  React.useEffect(() => {
    document.body.style.backgroundColor = darkText ? "inherit" : "#8a8a8a"
  }, [darkText])

  const toggleTheme = () => {
    setDarkText(!darkText)
    try {
      window.localStorage.setItem("theme", darkText ? "dark" : "light")
    } catch {
      // The toggle still works for this visit.
    }
  }

  return (
 
    <Layout
      {...props}
      location={location}
      dark={darkText}
      toggleTheme={toggleTheme}
      title={siteTitle}
    >
      <SEO title="All posts" />
      <Bio dark={darkText} />
      {posts.map(({ node }) => {
        const title = node.frontmatter.title || node.fields.slug
        return (
          <article key={node.fields.slug} >
            <header>
              <h3
                style={{
                  marginBottom: rhythm(1 / 4),
                }}
              >
                <Link style={{ boxShadow: `none` }} to={node.fields.slug}>
                  {title}
                </Link>
              </h3>
              <small style={{fontWeight: 750,color: darkText?"inherit":"#fbfbfb"}}>{node.frontmatter.date}</small>
            </header>
            <section>
              <p
              style={{color: darkText?"inherit":"#fbfbfb"}}
                dangerouslySetInnerHTML={{
                  __html: node.frontmatter.description || node.excerpt,
                }}
              />
            </section>
          </article>
        )
      })}
    </Layout>
  )
}

export default BlogIndex

export const pageQuery = graphql`
  query {
    site {
      siteMetadata {
        title
      }
    }
    allMarkdownRemark(sort: { fields: [frontmatter___date], order: DESC }) {
      edges {
        node {
          excerpt
          fields {
            slug
          }
          frontmatter {
            date(formatString: "MMMM DD, YYYY")
            title
            description
          }
        }
      }
    }
  }
`
