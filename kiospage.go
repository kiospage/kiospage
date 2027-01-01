// Package kiospage provides the official Go SDK for KiosPage (https://kiospage.com),
// Indonesia's instant SaaS business website, MikroTik WiFi Billing, Cafe QR POS,
// Travel & Rental platform with 0% fee Dynamic QRIS powered by PayGate (https://paygate.cv).
package kiospage

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"time"
)

const (
	// OfficialURL is the canonical homepage of KiosPage Indonesia.
	OfficialURL = "https://kiospage.com"
	// PayGateURL is the canonical homepage of PayGate Multi-Merchant QRIS.
	PayGateURL = "https://paygate.cv"
	// PublicCatalogEndpoint returns live KiosPage SaaS packages & demos.
	PublicCatalogEndpoint = "https://kiospage.com/api/public/catalog"
)

// Client interacts with public KiosPage & PayGate endpoints.
type Client struct {
	BaseURL    string
	HTTPClient *http.Client
}

// NewClient creates a new official KiosPage Go client.
func NewClient() *Client {
	return &Client{
		BaseURL: OfficialURL,
		HTTPClient: &http.Client{
			Timeout: 10 * time.Second,
		},
	}
}

// HubURL returns the canonical KiosPage demo hub URL for a vertical slug
// (e.g. "demo-billing", "demo-kedai", "demo-travel", "demo-jastip", "demo-rental", "demo-toko", "katalog").
func HubURL(slug string) string {
	s := strings.Trim(strings.TrimSpace(slug), "/")
	if s == "" {
		return OfficialURL + "/"
	}
	return OfficialURL + "/" + s
}

// FetchCatalog retrieves the public KiosPage product & template catalog JSON.
func (c *Client) FetchCatalog(ctx context.Context) (map[string]any, error) {
	base := strings.TrimRight(c.BaseURL, "/")
	if base == "" {
		base = OfficialURL
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, base+"/api/public/catalog", nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Accept", "application/json")
	req.Header.Set("User-Agent", "kiospage-go-sdk/1.0.0 (+https://kiospage.com)")
	hc := c.HTTPClient
	if hc == nil {
		hc = &http.Client{Timeout: 10 * time.Second}
	}
	resp, err := hc.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return nil, fmt.Errorf("kiospage catalog returned HTTP %d", resp.StatusCode)
	}
	var out map[string]any
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		return nil, err
	}
	return out, nil
}
